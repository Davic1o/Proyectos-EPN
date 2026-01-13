<?php

namespace App\Observers;

use App\Models\ProyectoResultadoEsperado;
use App\Services\TranslationService;

class ProyectoResultadoEsperadoObserver
{
    protected $translationService;

    public function __construct(TranslationService $translationService)
    {
        $this->translationService = $translationService;
    }

    /**
     * Handle the ProyectoResultadoEsperado "created" event.
     */
    public function created(ProyectoResultadoEsperado $resultado): void
    {
        $this->translateResultado($resultado);
    }

    /**
     * Handle the ProyectoResultadoEsperado "updated" event.
     */
    public function updated(ProyectoResultadoEsperado $resultado): void
    {
        if ($resultado->wasChanged('resultado')) {
            $this->translateResultado($resultado);
        }
    }

    protected function translateResultado(ProyectoResultadoEsperado $resultado): void
    {
        if (empty($resultado->resultado)) {
            return;
        }

        // Traducir con fallback al texto original si falla
        $translated = $this->translationService->translate($resultado->resultado, 'es', 'en', true);
        
        $existing = $resultado->translation('en');
        if ($existing) {
            $existing->update(['resultado' => $translated ?? $resultado->resultado]);
        } else {
            $resultado->translations()->create([
                'locale' => 'en',
                'resultado' => $translated ?? $resultado->resultado,
            ]);
        }
    }
}
