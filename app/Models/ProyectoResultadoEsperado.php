<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class ProyectoResultadoEsperado extends Model
{
    use HasFactory;

    protected $table = 'proyecto_resultados_esperados';

    protected $fillable = [
        'proyecto_id',
        'resultado',
        'orden',
    ];

    /**
     * Relación con el proyecto
     */
    public function proyecto()
    {
        return $this->belongsTo(Proyecto::class, 'proyecto_id');
    }

    /**
     * Relación con traducciones
     */
    public function translations()
    {
        return $this->hasMany(ProyectoResultadoEsperadoTranslation::class, 'proyecto_resultado_esperado_id');
    }

    /**
     * Obtener traducción para un locale específico
     */
    public function translation($locale = null)
    {
        $locale = $locale ?? app()->getLocale();
        return $this->translations()->where('locale', $locale)->first();
    }
}
