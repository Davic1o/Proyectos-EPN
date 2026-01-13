<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\StoreProyectoRequest;
use App\Http\Requests\Admin\UpdateProyectoRequest;
use App\Models\Proyecto;
use App\Models\Ods;
use App\Models\User;
use App\Models\ProyectoMiembro;
use App\Models\ProyectoObjetivoEspecifico;
use App\Models\ProyectoResultadoEsperado;
use App\Models\ProyectoVideo;
use App\Models\ProyectoGaleria;
use App\Models\ProyectoEstadoArteAspecto;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;

class ProyectoController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request): Response
    {
        $query = Proyecto::with(['miembros.user', 'ods'])->latest();

        // Búsqueda
        if ($request->has('search') && $request->search) {
            $search = $request->search;
            $query->where(function ($q) use ($search) {
                $q->where('titulo', 'like', "%{$search}%")
                  ->orWhere('resumen', 'like', "%{$search}%")
                  ->orWhere('linea', 'like', "%{$search}%");
            });
        }

        // Filtro por estado
        if ($request->has('estado') && $request->estado) {
            $query->where('estado', $request->estado);
        }

        // Filtro por línea
        if ($request->has('linea') && $request->linea) {
            $query->where('linea', $request->linea);
        }

        $proyectos = $query->paginate(15)->withQueryString();

        return Inertia::render('Admin/Proyectos/Index', [
            'proyectos' => $proyectos,
            'filters' => $request->only(['search', 'estado', 'linea']),
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create(): Response
    {
        $ods = Ods::orderBy('nombre')->get();
        // Solo usuarios con rol Administrador o Investigador
        $users = User::whereIn('role', ['Administrador', 'Investigador'])
            ->orderBy('name')
            ->get(['id', 'name', 'email', 'role', 'institucion', 'especialidad', 'bio']);
        
        return Inertia::render('Admin/Proyectos/Create', [
            'ods' => $ods,
            'users' => $users,
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(StoreProyectoRequest $request)
    {
        // El slug ya se genera automáticamente en el FormRequest si no se proporciona
        $slug = $request->slug;
        
        // Manejar archivos del hero
        $heroImage = null;
        $heroVideo = null;
        $heroPoster = null;
        
        if ($request->hasFile('hero_image')) {
            $heroImage = $request->file('hero_image')->store('proyectos/hero', 'public');
        }
        if ($request->hasFile('hero_video')) {
            $heroVideo = $request->file('hero_video')->store('proyectos/hero', 'public');
        }
        if ($request->hasFile('hero_poster')) {
            $heroPoster = $request->file('hero_poster')->store('proyectos/hero', 'public');
        }
        
        // Manejar PDFs
        $pdfResumen = null;
        $pdfPoster = null;
        
        if ($request->hasFile('enlace_pdf_resumen')) {
            $pdfResumen = $request->file('enlace_pdf_resumen')->store('proyectos/pdfs', 'public');
        }
        if ($request->hasFile('enlace_pdf_poster')) {
            $pdfPoster = $request->file('enlace_pdf_poster')->store('proyectos/pdfs', 'public');
        }
        
        // Crear el proyecto
        $proyecto = Proyecto::create([
            'slug' => $slug,
            'titulo' => $request->titulo,
            'periodo' => $request->periodo,
            'estado' => $request->estado,
            'linea' => $request->linea,
            'resumen' => $request->resumen,
            'objetivo_general' => $request->objetivo_general,
            'hipotesis' => $request->hipotesis,
            'estado_arte_breve' => $request->estado_arte_breve,
            'hero_image' => $heroImage,
            'hero_video' => $heroVideo,
            'hero_poster' => $heroPoster,
            'hero_youtube_id' => $request->hero_youtube_id,
            'enlace_web' => $request->enlace_web,
            'enlace_pdf_resumen' => $pdfResumen,
            'enlace_pdf_poster' => $pdfPoster,
            'enlace_repo' => $request->enlace_repo,
        ]);
        
        // Sincronizar ODS
        if ($request->has('ods_ids')) {
            $proyecto->ods()->sync($request->ods_ids);
        }
        
        // Crear objetivos específicos
        if ($request->has('objetivos_especificos')) {
            foreach ($request->objetivos_especificos as $index => $objetivo) {
                if (!empty($objetivo)) {
                    ProyectoObjetivoEspecifico::create([
                        'proyecto_id' => $proyecto->id,
                        'objetivo' => $objetivo,
                        'orden' => $index,
                    ]);
                }
            }
        }
        
        // Crear resultados esperados
        if ($request->has('resultados_esperados')) {
            foreach ($request->resultados_esperados as $index => $resultado) {
                if (!empty($resultado)) {
                    ProyectoResultadoEsperado::create([
                        'proyecto_id' => $proyecto->id,
                        'resultado' => $resultado,
                        'orden' => $index,
                    ]);
                }
            }
        }
        
        // Crear aspectos clave del estado del arte
        if ($request->has('estado_arte_aspectos')) {
            foreach ($request->estado_arte_aspectos as $index => $aspecto) {
                if (!empty($aspecto)) {
                    ProyectoEstadoArteAspecto::create([
                        'proyecto_id' => $proyecto->id,
                        'aspecto' => $aspecto,
                        'orden' => $index,
                    ]);
                }
            }
        }
        
        // Crear miembros del equipo
        if ($request->has('miembros')) {
            foreach ($request->miembros as $index => $miembro) {
                $user = User::find($miembro['user_id']);
                
                // Actualizar datos del usuario si se proporcionan
                if ($user) {
                    $userData = [];
                    if (isset($miembro['institucion'])) {
                        $userData['institucion'] = $miembro['institucion'];
                    }
                    if (isset($miembro['especialidad'])) {
                        $userData['especialidad'] = $miembro['especialidad'];
                    }
                    if (isset($miembro['bio'])) {
                        $userData['bio'] = $miembro['bio'];
                    }
                    if (!empty($userData)) {
                        $user->update($userData);
                    }
                }
                
                ProyectoMiembro::create([
                    'proyecto_id' => $proyecto->id,
                    'user_id' => $miembro['user_id'],
                    'rol' => $miembro['rol'],
                    'institucion' => $miembro['institucion'] ?? $user->institucion ?? null,
                    'especialidad' => $miembro['especialidad'] ?? $user->especialidad ?? null,
                    'bio' => $miembro['bio'] ?? $user->bio ?? null,
                    'orden' => $miembro['orden'] ?? $index,
                ]);
            }
        }
        
        // Subir imágenes de galería
        if ($request->hasFile('galeria')) {
            foreach ($request->file('galeria') as $index => $imagen) {
                $imagenPath = $imagen->store('proyectos/galeria', 'public');
                ProyectoGaleria::create([
                    'proyecto_id' => $proyecto->id,
                    'imagen_url' => $imagenPath,
                    'orden' => $index,
                ]);
            }
        }
        
        // Crear videos (solo links)
        if ($request->has('videos')) {
            foreach ($request->videos as $index => $video) {
                if (!empty($video['url'])) {
                    ProyectoVideo::create([
                        'proyecto_id' => $proyecto->id,
                        'url' => $video['url'],
                        'titulo' => $video['titulo'] ?? null,
                        'orden' => $video['orden'] ?? $index,
                    ]);
                }
            }
        }
        
        return redirect()->route('admin.proyectos.index')
            ->with('success', 'Proyecto creado exitosamente.');
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit($id): Response
    {
        $proyecto = Proyecto::with([
            'miembros.user',
            'ods',
            'objetivosEspecificos',
            'resultadosEsperados',
            'estadoArteAspectos',
            'videos',
            'galeria',
        ])->findOrFail($id);
        
        $ods = Ods::orderBy('nombre')->get();
        // Solo usuarios con rol Administrador o Investigador
        $users = User::whereIn('role', ['Administrador', 'Investigador'])
            ->orderBy('name')
            ->get(['id', 'name', 'email', 'role', 'institucion', 'especialidad', 'bio']);
        
        // Formatear datos para el frontend
        $proyecto->galeria_urls = $proyecto->galeria->map(function ($item) {
            return [
                'id' => $item->id,
                'url' => Storage::url($item->imagen_url),
                'imagen_url' => $item->imagen_url,
            ];
        });
        
        // Formatear videos (solo links)
        $proyecto->videos_formateados = $proyecto->videos->map(function ($video) {
            return [
                'id' => $video->id,
                'url' => $video->url,
                'titulo' => $video->titulo,
                'orden' => $video->orden,
            ];
        });
        
        // Formatear miembros
        $proyecto->miembros_formateados = $proyecto->miembros->map(function ($miembro) {
            return [
                'id' => $miembro->id,
                'user_id' => $miembro->user_id,
                'rol' => $miembro->rol,
                'institucion' => $miembro->institucion,
                'especialidad' => $miembro->especialidad,
                'bio' => $miembro->bio,
                'orden' => $miembro->orden,
            ];
        });
        
        // URLs de hero images
        if ($proyecto->hero_image) {
            $proyecto->hero_image_url = Storage::url($proyecto->hero_image);
        }
        if ($proyecto->hero_video) {
            $proyecto->hero_video_url = Storage::url($proyecto->hero_video);
        }
        if ($proyecto->hero_poster) {
            $proyecto->hero_poster_url = Storage::url($proyecto->hero_poster);
        }
        if ($proyecto->enlace_pdf_resumen) {
            $proyecto->enlace_pdf_resumen_url = Storage::url($proyecto->enlace_pdf_resumen);
        }
        if ($proyecto->enlace_pdf_poster) {
            $proyecto->enlace_pdf_poster_url = Storage::url($proyecto->enlace_pdf_poster);
        }
        
        return Inertia::render('Admin/Proyectos/Edit', [
            'proyecto' => $proyecto,
            'ods' => $ods,
            'users' => $users,
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(UpdateProyectoRequest $request, $id)
    {
        $proyecto = Proyecto::findOrFail($id);
        
        // Generar slug si cambió
        $slug = $request->slug ?: Str::slug($request->titulo);
        
        $data = [
            'slug' => $slug,
            'titulo' => $request->titulo,
            'periodo' => $request->periodo,
            'estado' => $request->estado,
            'linea' => $request->linea,
            'resumen' => $request->resumen,
            'objetivo_general' => $request->objetivo_general,
            'hipotesis' => $request->hipotesis,
            'estado_arte_breve' => $request->estado_arte_breve,
            'hero_youtube_id' => $request->hero_youtube_id,
            'enlace_web' => $request->enlace_web,
            'enlace_repo' => $request->enlace_repo,
        ];
        
        // Manejar archivos del hero
        if ($request->hasFile('hero_image')) {
            if ($proyecto->hero_image && Storage::disk('public')->exists($proyecto->hero_image)) {
                Storage::disk('public')->delete($proyecto->hero_image);
            }
            $data['hero_image'] = $request->file('hero_image')->store('proyectos/hero', 'public');
        }
        
        if ($request->hasFile('hero_video')) {
            if ($proyecto->hero_video && Storage::disk('public')->exists($proyecto->hero_video)) {
                Storage::disk('public')->delete($proyecto->hero_video);
            }
            $data['hero_video'] = $request->file('hero_video')->store('proyectos/hero', 'public');
        }
        
        if ($request->hasFile('hero_poster')) {
            if ($proyecto->hero_poster && Storage::disk('public')->exists($proyecto->hero_poster)) {
                Storage::disk('public')->delete($proyecto->hero_poster);
            }
            $data['hero_poster'] = $request->file('hero_poster')->store('proyectos/hero', 'public');
        }
        
        // Manejar PDFs
        if ($request->hasFile('enlace_pdf_resumen')) {
            if ($proyecto->enlace_pdf_resumen && Storage::disk('public')->exists($proyecto->enlace_pdf_resumen)) {
                Storage::disk('public')->delete($proyecto->enlace_pdf_resumen);
            }
            $data['enlace_pdf_resumen'] = $request->file('enlace_pdf_resumen')->store('proyectos/pdfs', 'public');
        }
        
        if ($request->hasFile('enlace_pdf_poster')) {
            if ($proyecto->enlace_pdf_poster && Storage::disk('public')->exists($proyecto->enlace_pdf_poster)) {
                Storage::disk('public')->delete($proyecto->enlace_pdf_poster);
            }
            $data['enlace_pdf_poster'] = $request->file('enlace_pdf_poster')->store('proyectos/pdfs', 'public');
        }
        
        $proyecto->update($data);
        
        // Sincronizar ODS
        if ($request->has('ods_ids')) {
            $proyecto->ods()->sync($request->ods_ids);
        }
        
        // Actualizar objetivos específicos (eliminar y recrear)
        $proyecto->objetivosEspecificos()->delete();
        if ($request->has('objetivos_especificos')) {
            foreach ($request->objetivos_especificos as $index => $objetivo) {
                if (!empty($objetivo)) {
                    ProyectoObjetivoEspecifico::create([
                        'proyecto_id' => $proyecto->id,
                        'objetivo' => $objetivo,
                        'orden' => $index,
                    ]);
                }
            }
        }
        
        // Actualizar resultados esperados
        $proyecto->resultadosEsperados()->delete();
        if ($request->has('resultados_esperados')) {
            foreach ($request->resultados_esperados as $index => $resultado) {
                if (!empty($resultado)) {
                    ProyectoResultadoEsperado::create([
                        'proyecto_id' => $proyecto->id,
                        'resultado' => $resultado,
                        'orden' => $index,
                    ]);
                }
            }
        }
        
        // Actualizar aspectos clave del estado del arte
        $proyecto->estadoArteAspectos()->delete();
        if ($request->has('estado_arte_aspectos')) {
            foreach ($request->estado_arte_aspectos as $index => $aspecto) {
                if (!empty($aspecto)) {
                    ProyectoEstadoArteAspecto::create([
                        'proyecto_id' => $proyecto->id,
                        'aspecto' => $aspecto,
                        'orden' => $index,
                    ]);
                }
            }
        }
        
        // Actualizar miembros del equipo (eliminar y recrear)
        $proyecto->miembros()->delete();
        if ($request->has('miembros')) {
            foreach ($request->miembros as $index => $miembro) {
                $user = User::find($miembro['user_id']);
                
                // Actualizar datos del usuario si se proporcionan
                if ($user) {
                    $userData = [];
                    if (isset($miembro['institucion'])) {
                        $userData['institucion'] = $miembro['institucion'];
                    }
                    if (isset($miembro['especialidad'])) {
                        $userData['especialidad'] = $miembro['especialidad'];
                    }
                    if (isset($miembro['bio'])) {
                        $userData['bio'] = $miembro['bio'];
                    }
                    if (!empty($userData)) {
                        $user->update($userData);
                    }
                }
                
                ProyectoMiembro::create([
                    'proyecto_id' => $proyecto->id,
                    'user_id' => $miembro['user_id'],
                    'rol' => $miembro['rol'],
                    'institucion' => $miembro['institucion'] ?? $user->institucion ?? null,
                    'especialidad' => $miembro['especialidad'] ?? $user->especialidad ?? null,
                    'bio' => $miembro['bio'] ?? $user->bio ?? null,
                    'orden' => $miembro['orden'] ?? $index,
                ]);
            }
        }
        
        // Agregar nuevas imágenes a la galería
        if ($request->hasFile('galeria')) {
            foreach ($request->file('galeria') as $imagen) {
                $imagenPath = $imagen->store('proyectos/galeria', 'public');
                $maxOrden = $proyecto->galeria()->max('orden') ?? -1;
                ProyectoGaleria::create([
                    'proyecto_id' => $proyecto->id,
                    'imagen_url' => $imagenPath,
                    'orden' => $maxOrden + 1,
                ]);
            }
        }
        
        // Actualizar videos
        if ($request->has('videos')) {
            // Eliminar videos existentes
            $proyecto->videos()->delete();
            
            foreach ($request->videos as $index => $video) {
                if (!empty($video['url'])) {
                    ProyectoVideo::create([
                        'proyecto_id' => $proyecto->id,
                        'url' => $video['url'],
                        'titulo' => $video['titulo'] ?? null,
                        'orden' => $video['orden'] ?? $index,
                    ]);
                }
            }
        }
        
        return redirect()->route('admin.proyectos.index')
            ->with('success', 'Proyecto actualizado exitosamente.');
    }

    /**
     * Remove the specified resource from storage (soft delete).
     */
    public function destroy($id)
    {
        $proyecto = Proyecto::findOrFail($id);
        $proyecto->delete();

        return redirect()->route('admin.proyectos.index')
            ->with('success', 'Proyecto eliminado exitosamente.');
    }

    /**
     * Delete a gallery image.
     */
    public function deleteGalleryImage($id, $imageId)
    {
        $galeria = ProyectoGaleria::where('proyecto_id', $id)->findOrFail($imageId);
        
        if ($galeria->imagen_url && Storage::disk('public')->exists($galeria->imagen_url)) {
            Storage::disk('public')->delete($galeria->imagen_url);
        }
        
        $galeria->delete();
        
        return back()->with('success', 'Imagen eliminada exitosamente.');
    }
}
