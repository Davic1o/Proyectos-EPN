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
        Schema::create('proyecto_hito_translations', function (Blueprint $table) {
            $table->id();
            $table->unsignedBigInteger('proyecto_hito_id');
            $table->string('locale', 2); // es, en
            $table->text('hito');
            $table->timestamps();

            // Índice único para evitar duplicados
            $table->unique(['proyecto_hito_id', 'locale'], 'uk_hito_trans_locale');
            
            // Clave foránea con nombre corto
            $table->foreign('proyecto_hito_id', 'fk_hito_trans_hito')
                  ->references('id')
                  ->on('proyecto_hitos')
                  ->onDelete('cascade');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('proyecto_hito_translations');
    }
};
