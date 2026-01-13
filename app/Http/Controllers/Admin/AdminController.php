<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Proyecto;
use App\Models\User;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class AdminController extends Controller
{
    /**
     * Display the admin dashboard.
     */
    public function index(): Response
    {
        // Estadísticas para el dashboard del administrador
        $stats = [
            'total_proyectos' => Proyecto::count(),
            'proyectos_en_ejecucion' => Proyecto::where('estado', 'En ejecución')->count(),
            'proyectos_propuesta' => Proyecto::where('estado', 'Propuesta')->count(),
            'proyectos_finalizados' => Proyecto::where('estado', 'Finalizado')->count(),
            'total_usuarios' => User::count(),
            'usuarios_administradores' => User::where('role', 'Administrador')->count(),
            'usuarios_investigadores' => User::where('role', 'Investigador')->count(),
            'usuarios_normales' => User::where('role', 'Usuario')->count(),
        ];

        // Proyectos recientes
        $proyectos_recientes = Proyecto::with(['miembros.user'])
            ->latest()
            ->limit(5)
            ->get()
            ->map(function ($proyecto) {
                return [
                    'id' => $proyecto->id,
                    'slug' => $proyecto->slug,
                    'titulo' => $proyecto->titulo,
                    'estado' => $proyecto->estado,
                    'periodo' => $proyecto->periodo,
                    'linea' => $proyecto->linea,
                    'created_at' => $proyecto->created_at->format('d/m/Y'),
                ];
            });

        // Usuarios recientes
        $usuarios_recientes = User::latest()
            ->limit(5)
            ->get()
            ->map(function ($user) {
                return [
                    'id' => $user->id,
                    'name' => $user->name,
                    'email' => $user->email,
                    'role' => $user->role,
                    'created_at' => $user->created_at->format('d/m/Y'),
                ];
            });

        return Inertia::render('Admin/Dashboard', [
            'stats' => $stats,
            'proyectos_recientes' => $proyectos_recientes,
            'usuarios_recientes' => $usuarios_recientes,
        ]);
    }
}

