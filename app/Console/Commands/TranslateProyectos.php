<?php

namespace App\Console\Commands;

use App\Models\Proyecto;
use App\Services\TranslationService;
use Illuminate\Console\Command;

class TranslateProyectos extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'proyectos:translate {--id= : ID específico del proyecto a traducir}';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Genera traducciones en inglés para proyectos existentes';

    protected $translationService;

    /**
     * Create a new command instance.
     */
    public function __construct(TranslationService $translationService)
    {
        parent::__construct();
        $this->translationService = $translationService;
    }

    /**
     * Execute the console command.
     */
    public function handle()
    {
        // Verificar si el servicio está habilitado
        if (!$this->translationService->isEnabled()) {
            $this->error('❌ El servicio de traducción no está habilitado.');
            $this->info('');
            $this->info('Para habilitarlo, agrega esta variable a tu archivo .env:');
            $this->info('TRANSLATION_ENABLED=true');
            $this->info('');
            $this->info('Luego ejecuta: php artisan config:clear');
            return 1;
        }

        $this->info('🚀 Iniciando traducción de proyectos...');
        $this->info('');

        $proyectoId = $this->option('id');

        if ($proyectoId) {
            // Traducir un proyecto específico
            $proyecto = Proyecto::find($proyectoId);
            if (!$proyecto) {
                $this->error("❌ No se encontró el proyecto con ID: {$proyectoId}");
                return 1;
            }
            $proyectos = collect([$proyecto]);
        } else {
            // Traducir todos los proyectos
            $proyectos = Proyecto::all();
        }

        $bar = $this->output->createProgressBar($proyectos->count());
        $bar->start();

        $translated = 0;
        $skipped = 0;
        $errors = 0;

        foreach ($proyectos as $proyecto) {
            try {
                // Verificar si ya existe traducción
                $existingTranslation = $proyecto->translation('en');
                
                // Si ya existe traducción, actualizarla
                if ($existingTranslation) {
                    // Actualizar traducción existente
                    $this->translateProyecto($proyecto);
                    $translated++;
                } else {
                    // Crear nueva traducción
                    $this->translateProyecto($proyecto);
                    $translated++;
                }
            } catch (\Exception $e) {
                $this->newLine();
                $this->error("Error traduciendo proyecto ID {$proyecto->id}: " . $e->getMessage());
                $errors++;
            }
            
            $bar->advance();
        }

        $bar->finish();
        $this->newLine(2);
        
        $this->info("✅ Proceso completado:");
        $this->info("   - Proyectos traducidos: {$translated}");
        $this->info("   - Errores: {$errors}");
        
        return 0;
    }

    /**
     * Traducir un proyecto
     */
    protected function translateProyecto(Proyecto $proyecto): void
    {
        // Verificar si ya existe traducción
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
            $proyecto->translations()->create($translatedData);
        }

        // Traducir también los objetivos específicos, resultados esperados, hitos y aspectos
        $this->translateRelatedData($proyecto);
    }

    /**
     * Traducir datos relacionados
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

