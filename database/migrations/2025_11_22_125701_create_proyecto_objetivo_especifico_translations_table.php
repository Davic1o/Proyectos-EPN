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
        Schema::create('proyecto_objetivo_especifico_translations', function (Blueprint $table) {
            $table->id();
            $table->unsignedBigInteger('proyecto_objetivo_especifico_id');
            $table->string('locale', 2); // es, en
            $table->text('objetivo');
            $table->timestamps();

            // Índice único para evitar duplicados
            $table->unique(['proyecto_objetivo_especifico_id', 'locale'], 'uk_obj_esp_trans_locale');
            
            // Clave foránea con nombre corto
            $table->foreign('proyecto_objetivo_especifico_id', 'fk_obj_esp_trans_obj_esp')
                  ->references('id')
                  ->on('proyecto_objetivos_especificos')
                  ->onDelete('cascade');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('proyecto_objetivo_especifico_translations');
    }
};
