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
        Schema::create('proyecto_estado_arte_aspecto_translations', function (Blueprint $table) {
            $table->id();
            $table->unsignedBigInteger('proyecto_estado_arte_aspecto_id');
            $table->string('locale', 2); // es, en
            $table->text('aspecto');
            $table->timestamps();

            // Índice único para evitar duplicados
            $table->unique(['proyecto_estado_arte_aspecto_id', 'locale'], 'uk_ea_aspecto_trans_locale');
            
            // Clave foránea con nombre corto
            $table->foreign('proyecto_estado_arte_aspecto_id', 'fk_ea_aspecto_trans_ea_aspecto')
                  ->references('id')
                  ->on('proyecto_estado_arte_aspectos')
                  ->onDelete('cascade');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('proyecto_estado_arte_aspecto_translations');
    }
};
