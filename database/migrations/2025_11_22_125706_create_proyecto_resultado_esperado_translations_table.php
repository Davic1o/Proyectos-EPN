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
        Schema::create('proyecto_resultado_esperado_translations', function (Blueprint $table) {
            $table->id();
            $table->unsignedBigInteger('proyecto_resultado_esperado_id');
            $table->string('locale', 2); // es, en
            $table->text('resultado');
            $table->timestamps();

            // Índice único para evitar duplicados
            $table->unique(['proyecto_resultado_esperado_id', 'locale'], 'uk_res_esp_trans_locale');
            
            // Clave foránea con nombre corto
            $table->foreign('proyecto_resultado_esperado_id', 'fk_res_esp_trans_res_esp')
                  ->references('id')
                  ->on('proyecto_resultados_esperados')
                  ->onDelete('cascade');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('proyecto_resultado_esperado_translations');
    }
};
