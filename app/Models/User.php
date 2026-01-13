<?php

namespace App\Models;

// use Illuminate\Contracts\Auth\MustVerifyEmail;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Laravel\Sanctum\HasApiTokens;

class User extends Authenticatable
{
    use HasApiTokens, HasFactory, Notifiable, SoftDeletes;

    /**
     * The attributes that are mass assignable.
     *
     * @var array<int, string>
     */
    protected $fillable = [
        'name',
        'email',
        'password',
        'role',
        'avatar',
        'institucion',
        'especialidad',
        'bio',
    ];

    /**
     * The attributes that should be hidden for serialization.
     *
     * @var array<int, string>
     */
    protected $hidden = [
        'password',
        'remember_token',
    ];

    /**
     * The attributes that should be cast.
     *
     * @var array<string, string>
     */
    protected $casts = [
        'email_verified_at' => 'datetime',
        'password' => 'hashed',
    ];

    /**
     * Relación con proyectos como miembro
     */
    public function proyectos()
    {
        return $this->belongsToMany(Proyecto::class, 'proyecto_miembros', 'user_id', 'proyecto_id')
            ->withPivot('rol', 'institucion', 'especialidad', 'bio', 'orden')
            ->withTimestamps();
    }

    /**
     * Relación directa con proyecto_miembros
     */
    public function proyectoMiembros()
    {
        return $this->hasMany(ProyectoMiembro::class, 'user_id');
    }
}
