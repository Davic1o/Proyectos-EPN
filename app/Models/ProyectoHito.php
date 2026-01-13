<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class ProyectoHito extends Model
{
    use HasFactory;

    protected $table = 'proyecto_hitos';

    protected $fillable = [
        'proyecto_id',
        'fecha',
        'hito',
        'completado',
        'orden',
    ];

    protected $casts = [
        'completado' => 'boolean',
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
        return $this->hasMany(ProyectoHitoTranslation::class, 'proyecto_hito_id');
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
