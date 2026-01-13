<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class ProyectoVideo extends Model
{
    use HasFactory;

    protected $table = 'proyecto_videos';

    protected $fillable = [
        'proyecto_id',
        'url',
        'titulo',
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
