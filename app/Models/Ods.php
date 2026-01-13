<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Ods extends Model
{
    use HasFactory;

    protected $table = 'ods';

    protected $fillable = [
        'nombre',
        'codigo',
        'descripcion',
        'icono',
    ];

    /**
     * Relación muchos a muchos con proyectos
     */
    public function proyectos()
    {
        return $this->belongsToMany(Proyecto::class, 'proyecto_ods', 'ods_id', 'proyecto_id');
    }
}
