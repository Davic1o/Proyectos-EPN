<?php

namespace App\Observers;

use App\Models\ProyectoObjetivoEspecifico;
use App\Services\TranslationService;

class ProyectoObjetivoEspecificoObserver
{
    protected $translationService;

    public function __construct(TranslationService $translationService)
    {
        $this->translationService = $translationService;
    }

    /**
     * Handle the ProyectoObjetivoEspecifico "created" event.
     */
    public function created(ProyectoObjetivoEspecifico $objetivo): void
    {
        $this->translateObjetivo($objetivo);
    }

    /**
     * Handle the ProyectoObjetivoEspecifico "updated" event.
     */
    public function updated(ProyectoObjetivoEspecifico $objetivo): void
    {
        if ($objetivo->wasChanged('objetivo')) {
            $this->translateObjetivo($objetivo);
        }
    }

    protected function translateObjetivo(ProyectoObjetivoEspecifico $objetivo): void
    {
        if (empty($objetivo->objetivo)) {
            return;
        }

        // Traducir con fallback al texto original si falla
        $translated = $this->translationService->translate($objetivo->objetivo, 'es', 'en', true);
        
        $existing = $objetivo->translation('en');
        if ($existing) {
            $existing->update(['objetivo' => $translated ?? $objetivo->objetivo]);
        } else {
            $objetivo->translations()->create([
                'locale' => 'en',
                'objetivo' => $translated ?? $objetivo->objetivo,
            ]);
        }
    }
}
