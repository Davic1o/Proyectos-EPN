<?php

namespace App\Http\Controllers\Landing;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\StoreProyectoRequest;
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
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;

class LandingController extends Controller
{
    /**
     * Display the welcome page.
     */
    public function index(): Response
    {
        // Calcular estadísticas reales
        $lineasUnicas = Proyecto::whereNotNull('linea')
            ->where('linea', '!=', '')
            ->distinct()
            ->pluck('linea')
            ->count();

        $stats = [
            'proyectos_activos' => Proyecto::count(),
            'investigadores' => User::whereIn('role', ['Investigador', 'Administrador'])->count(),
            'lineas_investigacion' => $lineasUnicas,
        ];

        return Inertia::render('Welcome', [
            'canLogin' => \Illuminate\Support\Facades\Route::has('login'),
            'canRegister' => \Illuminate\Support\Facades\Route::has('register'),
            'stats' => $stats,
        ]);
    }

    /**
     * Display the projects listing page.
     */
    public function proyectos(Request $request): Response
    {
        // Verificar si el usuario está autenticado
        if (!$request->user()) {
            return Inertia::render('Landing/Proyectos/AuthRequired');
        }

        // Obtener todos los proyectos activos con sus relaciones y traducciones
        $proyectos = Proyecto::with([
            'miembros.user' => function ($query) {
                $query->withTrashed(); // Incluir usuarios eliminados si es necesario
            },
            'miembros.translations' => function ($query) {
                $query->where('locale', 'en');
            },
            'miembros' => function ($query) {
                $query->orderBy('orden');
            },
            'ods',
            'objetivosEspecificos.translations' => function ($query) {
                $query->where('locale', 'en');
            },
            'objetivosEspecificos' => function ($query) {
                $query->orderBy('orden');
            },
            'resultadosEsperados.translations' => function ($query) {
                $query->where('locale', 'en');
            },
            'resultadosEsperados' => function ($query) {
                $query->orderBy('orden');
            },
            'translations' => function ($query) {
                $query->where('locale', 'en');
            },
        ])->get();

        // Formatear los proyectos para el frontend con traducciones
        $proyectosFormateados = $proyectos->map(function ($proyecto) {
            $translation = $proyecto->translation('en');

            return [
                'id' => $proyecto->slug,
                'titulo' => [
                    'es' => $proyecto->titulo,
                    'en' => $translation?->titulo ?? $proyecto->titulo,
                ],
                'resumen' => [
                    'es' => $proyecto->resumen,
                    'en' => $translation?->resumen ?? $proyecto->resumen,
                ],
                'periodo' => $proyecto->periodo,
                'estado' => $proyecto->estado,
                'linea' => [
                    'es' => $proyecto->linea,
                    'en' => $translation?->linea ?? $proyecto->linea,
                ],
                'directores' => $proyecto->miembros
                    ->whereIn('rol', ['Director', 'Co-Director'])
                    ->filter(function ($miembro) {
                        return $miembro->user !== null; // Solo incluir si el usuario existe
                    })
                    ->map(function ($miembro) {
                        return [
                            'rol' => $miembro->rol,
                            'nombre' => $miembro->user->name,
                        ];
                    })
                    ->values(),
                'colaboradores' => $proyecto->miembros
                    ->whereIn('rol', ['Colaborador Interno', 'Colaborador Externo'])
                    ->filter(function ($miembro) {
                        return $miembro->user !== null; // Solo incluir si el usuario existe
                    })
                    ->map(function ($miembro) {
                        return [
                            'rol' => $miembro->rol,
                            'nombre' => $miembro->user->name,
                        ];
                    })
                    ->values(),
                'ods' => $proyecto->ods->pluck('nombre')->toArray(),
                'link' => route('proyectos.show', $proyecto->slug),
            ];
        });

        return Inertia::render('Landing/Proyectos', [
            'proyectos' => $proyectosFormateados,
        ]);
    }

    /**
     * Display a single project detail page.
     */
    public function show(Request $request, string $slug): Response
    {
        // Verificar si el usuario está autenticado
        if (!$request->user()) {
            return Inertia::render('Landing/Proyectos/AuthRequired');
        }

        $proyecto = Proyecto::with([
            'miembros.user' => function ($query) {
                $query->withTrashed(); // Incluir usuarios eliminados si es necesario
            },
            'miembros.translations' => function ($query) {
                $query->where('locale', 'en');
            },
            'miembros' => function ($query) {
                $query->orderBy('orden');
            },
            'ods',
            'objetivosEspecificos.translations' => function ($query) {
                $query->where('locale', 'en');
            },
            'objetivosEspecificos' => function ($query) {
                $query->orderBy('orden');
            },
            'resultadosEsperados.translations' => function ($query) {
                $query->where('locale', 'en');
            },
            'resultadosEsperados' => function ($query) {
                $query->orderBy('orden');
            },
            'hitos.translations' => function ($query) {
                $query->where('locale', 'en');
            },
            'hitos' => function ($query) {
                $query->orderBy('orden');
            },
            'videos' => function ($query) {
                $query->orderBy('orden');
            },
            'galeria' => function ($query) {
                $query->orderBy('orden');
            },
            'estadoArteAspectos.translations' => function ($query) {
                $query->where('locale', 'en');
            },
            'estadoArteAspectos' => function ($query) {
                $query->orderBy('orden');
            },
            'translations' => function ($query) {
                $query->where('locale', 'en');
            },
        ])->where('slug', $slug)->firstOrFail();

        // Obtener traducción en inglés
        $translation = $proyecto->translation('en');

        // Formatear el proyecto para el frontend con traducciones
        $proyectoFormateado = [
            'id' => $proyecto->slug,
            'titulo' => [
                'es' => $proyecto->titulo,
                'en' => $translation?->titulo ?? $proyecto->titulo,
            ],
            'slug' => $proyecto->slug,
            'periodo' => $proyecto->periodo,
            'estado' => $proyecto->estado,
            'linea' => [
                'es' => $proyecto->linea,
                'en' => $translation?->linea ?? $proyecto->linea,
            ],
            'ods' => $proyecto->ods->pluck('nombre')->toArray(),
            'resumen' => [
                'es' => $proyecto->resumen,
                'en' => $translation?->resumen ?? $proyecto->resumen,
            ],
            'objetivoGeneral' => [
                'es' => $proyecto->objetivo_general,
                'en' => $translation?->objetivo_general ?? $proyecto->objetivo_general,
            ],
            'objetivosEspecificos' => $proyecto->objetivosEspecificos->map(function ($obj) {
                $trans = $obj->translation('en');
                return [
                    'es' => $obj->objetivo,
                    'en' => $trans?->objetivo ?? $obj->objetivo,
                ];
            })->toArray(),
            'hipotesis' => [
                'es' => $proyecto->hipotesis,
                'en' => $translation?->hipotesis ?? $proyecto->hipotesis,
            ],
            'resultadosEsperados' => $proyecto->resultadosEsperados->map(function ($res) {
                $trans = $res->translation('en');
                return [
                    'es' => $res->resultado,
                    'en' => $trans?->resultado ?? $res->resultado,
                ];
            })->toArray(),
            'estadoArteBreve' => [
                'es' => $proyecto->estado_arte_breve,
                'en' => $translation?->estado_arte_breve ?? $proyecto->estado_arte_breve,
            ],
            'estadoArteAspectos' => $proyecto->estadoArteAspectos->map(function ($aspecto) {
                $trans = $aspecto->translation('en');
                return [
                    'es' => $aspecto->aspecto,
                    'en' => $trans?->aspecto ?? $aspecto->aspecto,
                ];
            })->toArray(),
            'equipo' => [
                'directores' => $proyecto->miembros
                    ->whereIn('rol', ['Director', 'Co-Director'])
                    ->filter(function ($miembro) {
                        return $miembro->user !== null; // Solo incluir si el usuario existe
                    })
                    ->map(function ($miembro) {
                        $user = $miembro->user;
                        $avatarUrl = null;
                        if ($user->avatar) {
                            $avatarUrl = Storage::url($user->avatar);
                        }
                        $miembroTrans = $miembro->translation('en');
                        return [
                            'rol' => $miembro->rol,
                            'nombre' => $user->name,
                            'avatar' => $avatarUrl,
                            'email' => $user->email,
                            'institucion' => [
                                'es' => $miembro->institucion,
                                'en' => $miembroTrans?->institucion ?? $miembro->institucion,
                            ],
                            'especialidad' => [
                                'es' => $miembro->especialidad,
                                'en' => $miembroTrans?->especialidad ?? $miembro->especialidad,
                            ],
                            'bio' => [
                                'es' => $miembro->bio,
                                'en' => $miembroTrans?->bio ?? $miembro->bio,
                            ],
                        ];
                    })
                    ->values(),
                'colaboradores' => $proyecto->miembros
                    ->whereIn('rol', ['Colaborador Interno', 'Colaborador Externo'])
                    ->filter(function ($miembro) {
                        return $miembro->user !== null; // Solo incluir si el usuario existe
                    })
                    ->map(function ($miembro) {
                        $user = $miembro->user;
                        $avatarUrl = null;
                        if ($user->avatar) {
                            $avatarUrl = Storage::url($user->avatar);
                        }
                        $miembroTrans = $miembro->translation('en');
                        return [
                            'rol' => $miembro->rol,
                            'nombre' => $user->name,
                            'avatar' => $avatarUrl,
                            'email' => $user->email,
                            'institucion' => [
                                'es' => $miembro->institucion,
                                'en' => $miembroTrans?->institucion ?? $miembro->institucion,
                            ],
                            'especialidad' => [
                                'es' => $miembro->especialidad,
                                'en' => $miembroTrans?->especialidad ?? $miembro->especialidad,
                            ],
                            'bio' => [
                                'es' => $miembro->bio,
                                'en' => $miembroTrans?->bio ?? $miembro->bio,
                            ],
                        ];
                    })
                    ->values(),
            ],
            'hero' => [
                'image' => $proyecto->hero_image ? Storage::url($proyecto->hero_image) : null,
                'video' => $proyecto->hero_video ? Storage::url($proyecto->hero_video) : null,
                'poster' => $proyecto->hero_poster ? Storage::url($proyecto->hero_poster) : null,
                'youtubeId' => $proyecto->hero_youtube_id,
            ],
            'galeria' => $proyecto->galeria->map(function ($item) {
                return Storage::url($item->imagen_url);
            })->toArray(),
            'enlaces' => [
                'web' => $proyecto->enlace_web,
                'pdfResumen' => $proyecto->enlace_pdf_resumen ? Storage::url($proyecto->enlace_pdf_resumen) : null,
                'pdfPoster' => $proyecto->enlace_pdf_poster ? Storage::url($proyecto->enlace_pdf_poster) : null,
                'repo' => $proyecto->enlace_repo,
                'videos' => $proyecto->videos->map(function ($video) {
                    // Si es un archivo local (no URL), usar Storage::url()
                    $url = $video->url;
                    if ($url && !filter_var($url, FILTER_VALIDATE_URL)) {
                        $url = Storage::url($url);
                    }
                    return [
                        'url' => $url,
                        'titulo' => $video->titulo,
                    ];
                })->toArray(),
            ],
            'milestones' => $proyecto->hitos->map(function ($hito) {
                $hitoTrans = $hito->translation('en');
                return [
                    'fecha' => $hito->fecha,
                    'hito' => [
                        'es' => $hito->hito,
                        'en' => $hitoTrans?->hito ?? $hito->hito,
                    ],
                    'completado' => (bool) $hito->completado,
                ];
            })->toArray(),
        ];

        return Inertia::render('Landing/Proyectos/Show', [
            'proyecto' => $proyectoFormateado,
        ]);
    }

    /**
     * Show the form for creating a new project.
     * 
     * @return Response|RedirectResponse
     */
    public function create(Request $request)
    {
        // Verificar si el usuario está autenticado
        if (!$request->user()) {
            return redirect()->route('login');
        }

        $ods = Ods::orderBy('nombre')->get();
        // Solo usuarios con rol Administrador o Investigador
        $users = User::whereIn('role', ['Administrador', 'Investigador'])
            ->orderBy('name')
            ->get(['id', 'name', 'email', 'role', 'institucion', 'especialidad', 'bio']);
        
        return Inertia::render('Landing/Proyectos/Create', [
            'ods' => $ods,
            'users' => $users,
        ]);
    }

    /**
     * Store a newly created project.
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
        
        return redirect()->route('proyectos.show', $proyecto->slug)
            ->with('success', 'Proyecto creado exitosamente.');
    }
}
