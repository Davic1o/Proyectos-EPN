<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('proyectos', function (Blueprint $table) {
            $table->id();
            $table->string('slug')->unique();
            $table->string('titulo');
            $table->string('periodo')->nullable(); // Ej: "2025–2027"
            $table->enum('estado', ['En ejecución', 'Propuesta', 'Finalizado'])->default('Propuesta');
            $table->string('linea')->nullable(); // Línea de investigación
            $table->text('resumen')->nullable();
            $table->text('objetivo_general')->nullable();
            $table->text('hipotesis')->nullable();
            $table->text('estado_arte_breve')->nullable();
            
            // Hero section
            $table->string('hero_image')->nullable();
            $table->string('hero_video')->nullable();
            $table->string('hero_poster')->nullable();
            $table->string('hero_youtube_id')->nullable();
            
            // Enlaces
            $table->string('enlace_web')->nullable();
            $table->string('enlace_pdf_resumen')->nullable();
            $table->string('enlace_pdf_poster')->nullable();
            $table->string('enlace_repo')->nullable();
            
            $table->timestamps();
            $table->softDeletes();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('proyectos');
    }
};
