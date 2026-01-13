<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class ProyectoObjetivoEspecificoTranslation extends Model
{
    use HasFactory;

    protected $table = 'proyecto_objetivo_especifico_translations';

    protected $fillable = [
        'proyecto_objetivo_especifico_id',
        'locale',
        'objetivo',
    ];

    /**
     * Relación con el objetivo específico
     */
    public function objetivoEspecifico()
    {
        return $this->belongsTo(ProyectoObjetivoEspecifico::class, 'proyecto_objetivo_especifico_id');
    }
}
