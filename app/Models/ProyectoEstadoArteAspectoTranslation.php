<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class ProyectoEstadoArteAspectoTranslation extends Model
{
    use HasFactory;

    protected $table = 'proyecto_estado_arte_aspecto_translations';

    protected $fillable = [
        'proyecto_estado_arte_aspecto_id',
        'locale',
        'aspecto',
    ];

    /**
     * Relación con el aspecto del estado del arte
     */
    public function estadoArteAspecto()
    {
        return $this->belongsTo(ProyectoEstadoArteAspecto::class, 'proyecto_estado_arte_aspecto_id');
    }
}
