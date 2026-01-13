<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class ProyectoTranslation extends Model
{
    use HasFactory;

    protected $table = 'proyecto_translations';

    protected $fillable = [
        'proyecto_id',
        'locale',
        'titulo',
        'resumen',
        'objetivo_general',
        'hipotesis',
        'estado_arte_breve',
        'linea',
    ];

    /**
     * Relación con el proyecto
     */
    public function proyecto()
    {
        return $this->belongsTo(Proyecto::class, 'proyecto_id');
    }
}
