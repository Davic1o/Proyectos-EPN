<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class ProyectoMiembroTranslation extends Model
{
    use HasFactory;

    protected $table = 'proyecto_miembro_translations';

    protected $fillable = [
        'proyecto_miembro_id',
        'locale',
        'bio',
        'especialidad',
        'institucion',
    ];

    /**
     * Relación con el proyecto miembro
     */
    public function proyectoMiembro()
    {
        return $this->belongsTo(ProyectoMiembro::class, 'proyecto_miembro_id');
    }
}
