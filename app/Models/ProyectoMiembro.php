<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class ProyectoMiembro extends Model
{
    use HasFactory, SoftDeletes;

    protected $table = 'proyecto_miembros';

    protected $fillable = [
        'proyecto_id',
        'user_id',
        'rol',
        'institucion',
        'especialidad',
        'bio',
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
     * Relación con el usuario
     */
    public function user()
    {
        return $this->belongsTo(User::class, 'user_id');
    }

    /**
     * Relación con traducciones
     */
    public function translations()
    {
        return $this->hasMany(ProyectoMiembroTranslation::class, 'proyecto_miembro_id');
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
