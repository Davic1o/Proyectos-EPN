<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class ProyectoGaleria extends Model
{
    use HasFactory;

    protected $table = 'proyecto_galeria';

    protected $fillable = [
        'proyecto_id',
        'imagen_url',
        'titulo',
        'descripcion',
        'orden',
    ];

    /**
     * Relación con el proyecto
     */
    public function proyecto()
    {
        return $this->belongsTo(Proyecto::class, 'proyecto_id');
    }
}
