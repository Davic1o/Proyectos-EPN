<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class ProyectoResultadoEsperadoTranslation extends Model
{
    use HasFactory;

    protected $table = 'proyecto_resultado_esperado_translations';

    protected $fillable = [
        'proyecto_resultado_esperado_id',
        'locale',
        'resultado',
    ];

    /**
     * Relación con el resultado esperado
     */
    public function resultadoEsperado()
    {
        return $this->belongsTo(ProyectoResultadoEsperado::class, 'proyecto_resultado_esperado_id');
    }
}
