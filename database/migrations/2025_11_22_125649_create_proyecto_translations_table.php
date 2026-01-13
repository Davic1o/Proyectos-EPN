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
        Schema::create('proyecto_translations', function (Blueprint $table) {
            $table->id();
            $table->foreignId('proyecto_id')->constrained('proyectos')->onDelete('cascade');
            $table->string('locale', 2); // es, en
            $table->string('titulo');
            $table->text('resumen')->nullable();
            $table->text('objetivo_general')->nullable();
            $table->text('hipotesis')->nullable();
            $table->text('estado_arte_breve')->nullable();
            $table->string('linea')->nullable();
            $table->timestamps();

            // Índice único para evitar duplicados
            $table->unique(['proyecto_id', 'locale'], 'uk_proyecto_trans_locale');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('proyecto_translations');
    }
};
