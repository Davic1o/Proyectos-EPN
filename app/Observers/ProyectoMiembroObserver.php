<?php

namespace App\Observers;

use App\Models\ProyectoMiembro;
use App\Services\TranslationService;

class ProyectoMiembroObserver
{
    protected $translationService;

    public function __construct(TranslationService $translationService)
    {
        $this->translationService = $translationService;
    }

    /**
     * Handle the ProyectoMiembro "created" event.
     */
    public function created(ProyectoMiembro $proyectoMiembro): void
    {
        $this->translateProyectoMiembro($proyectoMiembro);
    }

    /**
     * Handle the ProyectoMiembro "updated" event.
     */
    public function updated(ProyectoMiembro $proyectoMiembro): void
    {
        // Solo traducir si los campos traducibles cambiaron
        $translatableFields = ['bio', 'especialidad', 'institucion'];
        
        if ($proyectoMiembro->wasChanged($translatableFields)) {
            $this->translateProyectoMiembro($proyectoMiembro);
        }
    }

    /**
     * Traducir información del miembro a inglés
     */
    protected function translateProyectoMiembro(ProyectoMiembro $proyectoMiembro): void
    {
        // Verificar si ya existe traducción en inglés
        $existingTranslation = $proyectoMiembro->translation('en');
        
        // Campos a traducir
        $fieldsToTranslate = [
            'bio' => $proyectoMiembro->bio,
            'especialidad' => $proyectoMiembro->especialidad,
            'institucion' => $proyectoMiembro->institucion,
        ];

        $translatedData = [
            'proyecto_miembro_id' => $proyectoMiembro->id,
            'locale' => 'en',
        ];

        // Traducir cada campo
        foreach ($fieldsToTranslate as $field => $value) {
            if (!empty($value)) {
                // Traducir con fallback al texto original si falla
                $translated = $this->translationService->translate($value, 'es', 'en', true);
                $translatedData[$field] = $translated ?? $value; // Fallback adicional por seguridad
            } else {
                $translatedData[$field] = null;
            }
        }

        // Guardar o actualizar traducción
        if ($existingTranslation) {
            $existingTranslation->update($translatedData);
        } else {
            $proyectoMiembro->translations()->create($translatedData);
        }
    }
}
