<?php

namespace App\Http\Requests\Admin;

use App\Models\Proyecto;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class UpdateProyectoRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, \Illuminate\Contracts\Validation\Rule|array|string>
     */
    public function rules(): array
    {
        $proyectoId = $this->route('proyecto');

        return [
            // Información básica
            'titulo' => ['required', 'string', 'max:255'],
            'slug' => ['required', 'string', 'max:255', Rule::unique('proyectos')->ignore($proyectoId)],
            'periodo' => ['nullable', 'string', 'max:50'],
            'estado' => ['required', 'string', Rule::in(['En ejecución', 'Propuesta', 'Finalizado'])],
            'linea' => ['nullable', 'string', 'max:255'],
            
            // Contenido
            'resumen' => ['nullable', 'string'],
            'objetivo_general' => ['nullable', 'string'],
            'hipotesis' => ['nullable', 'string'],
            'estado_arte_breve' => ['nullable', 'string'],
            
            // Traducciones al inglés (opcionales - si no se proporcionan, se traducen automáticamente)
            'titulo_en' => ['nullable', 'string', 'max:255'],
            'resumen_en' => ['nullable', 'string'],
            'objetivo_general_en' => ['nullable', 'string'],
            'hipotesis_en' => ['nullable', 'string'],
            'estado_arte_breve_en' => ['nullable', 'string'],
            'linea_en' => ['nullable', 'string', 'max:255'],
            
            // Hero section
            'hero_image' => ['nullable', 'image', 'mimes:jpeg,png,jpg,gif', 'max:5120'],
            'hero_video' => ['nullable', 'mimes:mp4,webm,ogg,mov,avi', 'max:102400'], // 100MB
            'hero_poster' => ['nullable', 'image', 'mimes:jpeg,png,jpg,gif', 'max:5120'],
            'hero_youtube_id' => ['nullable', 'string', 'max:255'],
            
            // Enlaces
            'enlace_web' => ['nullable', 'url', 'max:255'],
            'enlace_pdf_resumen' => ['nullable', 'mimes:pdf', 'max:10240'],
            'enlace_pdf_poster' => ['nullable', 'mimes:pdf', 'max:10240'],
            'enlace_repo' => ['nullable', 'url', 'max:255'],
            
            // Arrays
            'objetivos_especificos' => ['nullable', 'array'],
            'objetivos_especificos.*' => ['string'],
            'resultados_esperados' => ['nullable', 'array'],
            'resultados_esperados.*' => ['string'],
            'estado_arte_aspectos' => ['nullable', 'array'],
            'estado_arte_aspectos.*' => ['string'],
            'ods_ids' => ['nullable', 'array'],
            'ods_ids.*' => ['exists:ods,id'],
            
            // Miembros del equipo
            'miembros' => ['nullable', 'array'],
            'miembros.*.user_id' => [
                'required',
                'exists:users,id',
                function ($attribute, $value, $fail) {
                    $user = \App\Models\User::find($value);
                    if ($user && !in_array($user->role, ['Administrador', 'Investigador'])) {
                        $fail('Solo se pueden asignar usuarios con rol Administrador o Investigador.');
                    }
                },
            ],
            'miembros.*.rol' => ['required', 'string', Rule::in(['Director', 'Co-Director', 'Colaborador Interno', 'Colaborador Externo'])],
            'miembros.*.institucion' => ['nullable', 'string', 'max:255'],
            'miembros.*.especialidad' => ['nullable', 'string', 'max:255'],
            'miembros.*.bio' => ['nullable', 'string'],
            'miembros.*.orden' => ['nullable', 'integer'],
            
            // Galería
            'galeria' => ['nullable', 'array'],
            'galeria.*' => ['image', 'mimes:jpeg,png,jpg,gif', 'max:5120'],
            
            // Videos (solo links)
            'videos' => ['nullable', 'array'],
            'videos.*.url' => ['required_with:videos', 'url', 'max:500'],
            'videos.*.titulo' => ['nullable', 'string', 'max:255'],
            'videos.*.orden' => ['nullable', 'integer'],
        ];
    }

    /**
     * Get custom messages for validator errors.
     *
     * @return array<string, string>
     */
    public function messages(): array
    {
        return [
            'hero_video.mimes' => 'El video debe ser de tipo: mp4, webm, ogg, mov o avi.',
            'hero_video.max' => 'El video no puede ser mayor a 100MB. Por favor, comprime el video o usa un archivo más pequeño.',
            'hero_video.uploaded' => 'Error al subir el video. Verifica que el archivo no esté corrupto y que no exceda el tamaño máximo permitido.',
        ];
    }
}
