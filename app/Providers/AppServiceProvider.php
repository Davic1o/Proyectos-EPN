<?php

namespace App\Providers;

use Illuminate\Support\ServiceProvider;

class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     */
    public function register(): void
    {
        //
    }

    /**
     * Bootstrap any application services.
     */
    public function boot(): void
    {
        // Registrar observers para traducción automática
        \App\Models\Proyecto::observe(\App\Observers\ProyectoObserver::class);
        \App\Models\ProyectoMiembro::observe(\App\Observers\ProyectoMiembroObserver::class);
        \App\Models\ProyectoObjetivoEspecifico::observe(\App\Observers\ProyectoObjetivoEspecificoObserver::class);
        \App\Models\ProyectoResultadoEsperado::observe(\App\Observers\ProyectoResultadoEsperadoObserver::class);
        \App\Models\ProyectoHito::observe(\App\Observers\ProyectoHitoObserver::class);
        \App\Models\ProyectoEstadoArteAspecto::observe(\App\Observers\ProyectoEstadoArteAspectoObserver::class);
    }
}
