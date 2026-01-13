<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Proyecto extends Model
{
    use HasFactory, SoftDeletes;

    protected $table = 'proyectos';

    protected $fillable = [
        'slug',
        'titulo',
        'periodo',
        'estado',
        'linea',
        'resumen',
        'objetivo_general',
        'hipotesis',
        'estado_arte_breve',
        'hero_image',
        'hero_video',
        'hero_poster',
        'hero_youtube_id',
        'enlace_web',
        'enlace_pdf_resumen',
        'enlace_pdf_poster',
        'enlace_repo',
    ];

    /**
     * Relación con los miembros del equipo
     */
    public function miembros()
    {
        return $this->hasMany(ProyectoMiembro::class, 'proyecto_id');
    }

    /**
     * Relación muchos a muchos con ODS
     */
    public function ods()
    {
        return $this->belongsToMany(Ods::class, 'proyecto_ods', 'proyecto_id', 'ods_id');
    }

    /**
     * Relación con objetivos específicos
     */
    public function objetivosEspecificos()
    {
        return $this->hasMany(ProyectoObjetivoEspecifico::class, 'proyecto_id');
    }

    /**
     * Relación con resultados esperados
     */
    public function resultadosEsperados()
    {
        return $this->hasMany(ProyectoResultadoEsperado::class, 'proyecto_id');
    }

    /**
     * Relación con hitos
     */
    public function hitos()
    {
        return $this->hasMany(ProyectoHito::class, 'proyecto_id');
    }

    /**
     * Relación con videos
     */
    public function videos()
    {
        return $this->hasMany(ProyectoVideo::class, 'proyecto_id');
    }

    /**
     * Relación con galería
     */
    public function galeria()
    {
        return $this->hasMany(ProyectoGaleria::class, 'proyecto_id');
    }

    /**
     * Relación con aspectos clave del estado del arte
     */
    public function estadoArteAspectos()
    {
        return $this->hasMany(ProyectoEstadoArteAspecto::class, 'proyecto_id');
    }

    /**
     * Relación con traducciones
     */
    public function translations()
    {
        return $this->hasMany(ProyectoTranslation::class, 'proyecto_id');
    }

    /**
     * Obtener traducción para un locale específico
     */
    public function translation($locale = null)
    {
        $locale = $locale ?? app()->getLocale();
        return $this->translations()->where('locale', $locale)->first();
    }

    /**
     * Obtener atributo traducido o fallback al original
     */
    public function getTranslatedAttribute($attribute, $locale = null)
    {
        $locale = $locale ?? app()->getLocale();
        
        // Si es español, retornar el valor original
        if ($locale === 'es') {
            return $this->$attribute;
        }

        // Buscar traducción
        $translation = $this->translation($locale);
        
        if ($translation && isset($translation->$attribute)) {
            return $translation->$attribute;
        }

        // Fallback al valor original
        return $this->$attribute;
    }
}
