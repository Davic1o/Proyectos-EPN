<?php

namespace App\Observers;

use App\Models\Proyecto;
use App\Services\TranslationService;

class ProyectoObserver
{
    protected $translationService;

    public function __construct(TranslationService $translationService)
    {
        $this->translationService = $translationService;
    }

    /**
     * Handle the Proyecto "created" event.
     */
    public function created(Proyecto $proyecto): void
    {
        // Traducir solo los campos del proyecto principal
        // Los datos relacionados (objetivos, resultados, etc.) se traducirán
        // automáticamente por sus propios Observers cuando se creen
        $this->translateProyecto($proyecto, false);
    }

    /**
     * Handle the Proyecto "updated" event.
     */
    public function updated(Proyecto $proyecto): void
    {
        // Solo traducir si los campos traducibles cambiaron
        $translatableFields = ['titulo', 'resumen', 'objetivo_general', 'hipotesis', 'estado_arte_breve', 'linea'];
        
        if ($proyecto->wasChanged($translatableFields)) {
            $this->translateProyecto($proyecto);
        }
    }

    /**
     * Traducir proyecto a inglés
     * 
     * @param Proyecto $proyecto
     * @param bool $translateRelated Si es true, también traduce datos relacionados
     */
    protected function translateProyecto(Proyecto $proyecto, bool $translateRelated = true): void
    {
        // Verificar si ya existe traducción en inglés
        $existingTranslation = $proyecto->translation('en');
        
        // Campos a traducir
        $fieldsToTranslate = [
            'titulo' => $proyecto->titulo,
            'resumen' => $proyecto->resumen,
            'objetivo_general' => $proyecto->objetivo_general,
            'hipotesis' => $proyecto->hipotesis,
            'estado_arte_breve' => $proyecto->estado_arte_breve,
            'linea' => $proyecto->linea,
        ];

        $translatedData = [
            'proyecto_id' => $proyecto->id,
            'locale' => 'en',
        ];

        // Traducir cada campo
        foreach ($fieldsToTranslate as $field => $value) {
            if (!empty($value)) {
                // Intentar traducir con fallback al texto original si falla
                $translated = $this->translationService->translate($value, 'es', 'en', true);
                // Si la traducción falló completamente, usar el texto original
                $translatedData[$field] = $translated ?? $value;
            } else {
                $translatedData[$field] = null;
            }
        }

        // Guardar o actualizar traducción
        if ($existingTranslation) {
            $existingTranslation->update($translatedData);
        } else {
            $proyecto->translations()->create($translatedData);
        }

        // Traducir también los objetivos específicos, resultados esperados, hitos y aspectos
        // Solo si se solicita y si el proyecto ya tiene datos relacionados cargados
        if ($translateRelated) {
            // Refrescar el modelo para cargar relaciones
            $proyecto->refresh();
            $this->translateRelatedData($proyecto);
        }
    }

    /**
     * Traducir datos relacionados (objetivos, resultados, hitos, aspectos)
     */
    protected function translateRelatedData(Proyecto $proyecto): void
    {
        // Traducir objetivos específicos
        foreach ($proyecto->objetivosEspecificos as $objetivo) {
            $this->translateObjetivoEspecifico($objetivo);
        }

        // Traducir resultados esperados
        foreach ($proyecto->resultadosEsperados as $resultado) {
            $this->translateResultadoEsperado($resultado);
        }

        // Traducir hitos
        foreach ($proyecto->hitos as $hito) {
            $this->translateHito($hito);
        }

        // Traducir aspectos del estado del arte
        foreach ($proyecto->estadoArteAspectos as $aspecto) {
            $this->translateEstadoArteAspecto($aspecto);
        }
    }

    protected function translateObjetivoEspecifico($objetivo): void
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

    protected function translateResultadoEsperado($resultado): void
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

    protected function translateHito($hito): void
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

    protected function translateEstadoArteAspecto($aspecto): void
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
