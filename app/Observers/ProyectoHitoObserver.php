<?php

namespace App\Observers;

use App\Models\ProyectoHito;
use App\Services\TranslationService;

class ProyectoHitoObserver
{
    protected $translationService;

    public function __construct(TranslationService $translationService)
    {
        $this->translationService = $translationService;
    }

    /**
     * Handle the ProyectoHito "created" event.
     */
    public function created(ProyectoHito $hito): void
    {
        $this->translateHito($hito);
    }

    /**
     * Handle the ProyectoHito "updated" event.
     */
    public function updated(ProyectoHito $hito): void
    {
        if ($hito->wasChanged('hito')) {
            $this->translateHito($hito);
        }
    }

    protected function translateHito(ProyectoHito $hito): void
    {
        if (empty($hito->hito)) {
            return;
        }

        // Traducir con fallback al texto original si falla
        $translated = $this->translationService->translate($hito->hito, 'es', 'en', true);
        
        $existing = $hito->translation('en');
        if ($existing) {
            $existing->update(['hito' => $translated ?? $hito->hito]);
        } else {
            $hito->translations()->create([
                'locale' => 'en',
                'hito' => $translated ?? $hito->hito,
            ]);
        }
    }
}
