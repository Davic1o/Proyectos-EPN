<?php

use App\Http\Controllers\ProfileController;
use App\Http\Controllers\Landing\LandingController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

/*
|--------------------------------------------------------------------------
| Web Routes
|--------------------------------------------------------------------------
|
| Here is where you can register web routes for your application. These
| routes are loaded by the RouteServiceProvider within a group which
| contains the "web" middleware group. Now create something great!
|
*/

Route::get('/', [LandingController::class, 'index'])->name('home');

// Rutas públicas
Route::get('/dashboard', function () {
    $user = auth()->user();

    // Redirigir según el rol del usuario
    if ($user) {
        switch ($user->role) {
            case 'Administrador':
                return redirect()->route('admin.index');
            case 'Investigador':
                return redirect()->route('investigator.index');
            case 'Usuario':
            default:
                // Para usuarios normales, mostrar el dashboard con proyectos
                return Inertia::render('Dashboard');
        }
    }

    // Si no está autenticado, redirigir al login
    return redirect()->route('login');
})->middleware(['auth', 'verified'])->name('dashboard');

// Rutas de proyectos (verifican autenticación en el controlador)
Route::get('proyectos', [LandingController::class, 'proyectos'])->name('proyectos.index');
Route::get('proyectos/{slug}', [LandingController::class, 'show'])->name('proyectos.show');

// Rutas de autenticación (requieren login)
Route::middleware('auth')->group(function () {
    // Rutas de perfil
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
    
    // Rutas públicas para crear proyectos (usuarios autenticados)
    Route::get('proyectos/create', [LandingController::class, 'create'])->name('proyectos.create');
    Route::post('proyectos', [LandingController::class, 'store'])->name('proyectos.store');
});

// Rutas del Administrador
Route::middleware(['auth', 'role:Administrador'])->prefix('admin')->name('admin.')->group(function () {
    Route::get('/', [\App\Http\Controllers\Admin\AdminController::class, 'index'])->name('index');

    // Rutas de gestión de usuarios
    Route::resource('users', \App\Http\Controllers\Admin\UserController::class);
    Route::post('users/{user}/restore', [\App\Http\Controllers\Admin\UserController::class, 'restore'])->name('users.restore');
    Route::delete('users/{user}/force-delete', [\App\Http\Controllers\Admin\UserController::class, 'forceDelete'])->name('users.force-delete');

    // Rutas de gestión de proyectos
    Route::resource('proyectos', \App\Http\Controllers\Admin\ProyectoController::class);
    Route::delete('proyectos/{proyecto}/galeria/{galeria}', [\App\Http\Controllers\Admin\ProyectoController::class, 'deleteGalleryImage'])->name('proyectos.galeria.delete');
});

// Rutas del Investigador
Route::middleware(['auth', 'role:Investigador'])->prefix('investigator')->name('investigator.')->group(function () {
    Route::get('/', [\App\Http\Controllers\Investigator\InvestigatorController::class, 'index'])->name('index');
    Route::get('/profile', [\App\Http\Controllers\Investigator\InvestigatorController::class, 'editProfile'])->name('profile.edit');
    Route::patch('/profile', [\App\Http\Controllers\Investigator\InvestigatorController::class, 'updateProfile'])->name('profile.update');
    Route::get('/proyectos', [\App\Http\Controllers\Investigator\InvestigatorController::class, 'proyectos'])->name('proyectos.index');
    Route::get('/proyectos/{proyecto}/miembro', [\App\Http\Controllers\Investigator\InvestigatorController::class, 'editProyectoMiembro'])->name('proyectos.miembro.edit');
    Route::patch('/proyectos/{proyecto}/miembro', [\App\Http\Controllers\Investigator\InvestigatorController::class, 'updateProyectoMiembro'])->name('proyectos.miembro.update');
});

require __DIR__.'/auth.php';
