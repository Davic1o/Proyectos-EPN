<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class ProyectoObjetivoEspecifico extends Model
{
    use HasFactory;

    protected $table = 'proyecto_objetivos_especificos';

    protected $fillable = [
        'proyecto_id',
        'objetivo',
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
        return $this->hasMany(ProyectoObjetivoEspecificoTranslation::class, 'proyecto_objetivo_especifico_id');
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
