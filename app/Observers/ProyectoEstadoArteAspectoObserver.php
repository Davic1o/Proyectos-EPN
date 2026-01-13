<?php

namespace App\Observers;

use App\Models\ProyectoEstadoArteAspecto;
use App\Services\TranslationService;

class ProyectoEstadoArteAspectoObserver
{
    protected $translationService;

    public function __construct(TranslationService $translationService)
    {
        $this->translationService = $translationService;
    }

    /**
     * Handle the ProyectoEstadoArteAspecto "created" event.
     */
    public function created(ProyectoEstadoArteAspecto $aspecto): void
    {
        $this->translateAspecto($aspecto);
    }

    /**
     * Handle the ProyectoEstadoArteAspecto "updated" event.
     */
    public function updated(ProyectoEstadoArteAspecto $aspecto): void
    {
        if ($aspecto->wasChanged('aspecto')) {
            $this->translateAspecto($aspecto);
        }
    }

    protected function translateAspecto(ProyectoEstadoArteAspecto $aspecto): void
    {
        if (empty($aspecto->aspecto)) {
            return;
        }

        // Traducir con fallback al texto original si falla
        $translated = $this->translationService->translate($aspecto->aspecto, 'es', 'en', true);
        
        $existing = $aspecto->translation('en');
        if ($existing) {
            $existing->update(['aspecto' => $translated ?? $aspecto->aspecto]);
        } else {
            $aspecto->translations()->create([
                'locale' => 'en',
                'aspecto' => $translated ?? $aspecto->aspecto,
            ]);
        }
    }
}
