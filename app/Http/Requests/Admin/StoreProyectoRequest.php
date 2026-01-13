<?php

namespace App\Http\Requests\Admin;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;

class StoreProyectoRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Prepare the data for validation.
     */
    protected function prepareForValidation(): void
    {
        // Generar slug automáticamente si no se proporciona
        if (!$this->has('slug') || empty($this->slug)) {
            $baseSlug = Str::slug($this->titulo ?? '');
            $slug = $baseSlug;
            $counter = 1;
            
            // Asegurar que el slug sea único
            while (\App\Models\Proyecto::where('slug', $slug)->exists()) {
                $slug = $baseSlug . '-' . $counter;
                $counter++;
            }
            
            $this->merge([
                'slug' => $slug,
            ]);
        }
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, \Illuminate\Contracts\Validation\Rule|array|string>
     */
    public function rules(): array
    {
        return [
            // Información básica
            'titulo' => ['required', 'string', 'max:255'],
            'slug' => ['nullable', 'string', 'max:255', 'unique:proyectos,slug'],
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
            'objetivos_especificos.*' => ['nullable', 'string'],
            'resultados_esperados' => ['nullable', 'array'],
            'resultados_esperados.*' => ['nullable', 'string'],
            'estado_arte_aspectos' => ['nullable', 'array'],
            'estado_arte_aspectos.*' => ['nullable', 'string'],
            'ods_ids' => ['nullable', 'array'],
            'ods_ids.*' => ['exists:ods,id'],
            
            // Miembros del equipo
            'miembros' => ['nullable', 'array'],
            'miembros.*.user_id' => [
                'required_with:miembros',
                'exists:users,id',
                function ($attribute, $value, $fail) {
                    if ($value) {
                        $user = \App\Models\User::find($value);
                        if ($user && !in_array($user->role, ['Administrador', 'Investigador'])) {
                            $fail('Solo se pueden asignar usuarios con rol Administrador o Investigador.');
                        }
                    }
                },
            ],
            'miembros.*.rol' => ['required_with:miembros.*.user_id', 'string', Rule::in(['Director', 'Co-Director', 'Colaborador Interno', 'Colaborador Externo'])],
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
