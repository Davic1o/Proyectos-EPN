<?php

namespace App\Http\Controllers\Investigator;

use App\Http\Controllers\Controller;
use App\Http\Requests\Investigator\UpdateInvestigatorProfileRequest;
use App\Models\Proyecto;
use App\Models\ProyectoMiembro;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Inertia\Response;

class InvestigatorController extends Controller
{
    /**
     * Display the investigator dashboard.
     */
    public function index(Request $request): Response
    {
        $user = $request->user();
        
        // Obtener proyectos donde el usuario es miembro
        $proyectos = Proyecto::whereHas('miembros', function ($query) use ($user) {
            $query->where('user_id', $user->id);
        })
        ->with(['miembros.user', 'ods'])
        ->latest()
        ->get();

        // Estadísticas
        $stats = [
            'total_proyectos' => $proyectos->count(),
            'proyectos_en_ejecucion' => $proyectos->where('estado', 'En ejecución')->count(),
            'proyectos_finalizados' => $proyectos->where('estado', 'Finalizado')->count(),
            'proyectos_propuesta' => $proyectos->where('estado', 'Propuesta')->count(),
        ];

        return Inertia::render('Investigator/Dashboard', [
            'proyectos' => $proyectos,
            'stats' => $stats,
        ]);
    }

    /**
     * Show the form for editing the investigator profile.
     */
    public function editProfile(): Response
    {
        $user = auth()->user();
        $user->avatar_url = $user->avatar ? Storage::url($user->avatar) : null;

        return Inertia::render('Investigator/Profile/Edit', [
            'user' => $user,
        ]);
    }

    /**
     * Update the investigator profile.
     */
    public function updateProfile(UpdateInvestigatorProfileRequest $request)
    {
        $user = auth()->user();
        
        // Preparar datos para actualizar
        $data = [
            'name' => $request->input('name'),
            'email' => $request->input('email'),
            'institucion' => $request->input('institucion', ''),
            'especialidad' => $request->input('especialidad', ''),
            'bio' => $request->input('bio', ''),
        ];

        // Handle avatar upload
        if ($request->hasFile('avatar')) {
            // Delete old avatar if exists
            if ($user->avatar) {
                Storage::disk('public')->delete($user->avatar);
            }
            $data['avatar'] = $request->file('avatar')->store('avatars', 'public');
        } elseif ($request->boolean('remove_avatar')) {
            if ($user->avatar) {
                Storage::disk('public')->delete($user->avatar);
            }
            $data['avatar'] = null;
        }
        // Si no se cambia el avatar, no lo incluimos en el update

        // Only update password if provided
        if ($request->filled('password')) {
            $data['password'] = Hash::make($request->password);
        }

        $user->update($data);

        return redirect()->route('investigator.profile.edit')
            ->with('success', 'Perfil actualizado exitosamente.');
    }

    /**
     * Display projects where the investigator is a member.
     */
    public function proyectos(Request $request): Response
    {
        $user = $request->user();
        
        $query = Proyecto::whereHas('miembros', function ($q) use ($user) {
            $q->where('user_id', $user->id);
        })->with([
            'miembros' => function ($q) {
                $q->with('user');
            },
            'ods'
        ])->latest();

        // Búsqueda
        if ($request->has('search') && $request->search) {
            $search = $request->search;
            $query->where(function ($q) use ($search) {
                $q->where('titulo', 'like', "%{$search}%")
                  ->orWhere('resumen', 'like', "%{$search}%");
            });
        }

        // Filtro por estado
        if ($request->has('estado') && $request->estado) {
            $query->where('estado', $request->estado);
        }

        $proyectos = $query->paginate(15)->withQueryString();

        return Inertia::render('Investigator/Proyectos/Index', [
            'proyectos' => $proyectos,
            'filters' => $request->only(['search', 'estado']),
        ]);
    }

    /**
     * Show the form for editing project member information.
     */
    public function editProyectoMiembro($proyectoId): Response
    {
        $user = auth()->user();
        
        // Verificar que el usuario es miembro del proyecto
        $miembro = ProyectoMiembro::where('proyecto_id', $proyectoId)
            ->where('user_id', $user->id)
            ->with(['proyecto', 'user'])
            ->firstOrFail();

        $proyecto = $miembro->proyecto;

        return Inertia::render('Investigator/Proyectos/EditMiembro', [
            'proyecto' => $proyecto,
            'miembro' => $miembro,
        ]);
    }

    /**
     * Update project member information.
     */
    public function updateProyectoMiembro(Request $request, $proyectoId)
    {
        $user = auth()->user();
        
        // Verificar que el usuario es miembro del proyecto
        $miembro = ProyectoMiembro::where('proyecto_id', $proyectoId)
            ->where('user_id', $user->id)
            ->firstOrFail();

        $request->validate([
            'institucion' => ['nullable', 'string', 'max:255'],
            'especialidad' => ['nullable', 'string', 'max:255'],
            'bio' => ['nullable', 'string'],
        ]);

        $miembro->update([
            'institucion' => $request->institucion,
            'especialidad' => $request->especialidad,
            'bio' => $request->bio,
        ]);

        return redirect()->route('investigator.proyectos.index')
            ->with('success', 'Información actualizada exitosamente.');
    }
}
