<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class ProyectoHitoTranslation extends Model
{
    use HasFactory;

    protected $table = 'proyecto_hito_translations';

    protected $fillable = [
        'proyecto_hito_id',
        'locale',
        'hito',
    ];

    /**
     * Relación con el hito
     */
    public function hito()
    {
        return $this->belongsTo(ProyectoHito::class, 'proyecto_hito_id');
    }
}
