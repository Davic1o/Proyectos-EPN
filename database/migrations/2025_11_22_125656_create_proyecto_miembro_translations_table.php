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
        Schema::create('proyecto_miembro_translations', function (Blueprint $table) {
            $table->id();
            $table->foreignId('proyecto_miembro_id')->constrained('proyecto_miembros')->onDelete('cascade');
            $table->string('locale', 2); // es, en
            $table->text('bio')->nullable();
            $table->string('especialidad')->nullable();
            $table->string('institucion')->nullable();
            $table->timestamps();

            // Índice único para evitar duplicados
            $table->unique(['proyecto_miembro_id', 'locale'], 'uk_miembro_trans_locale');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('proyecto_miembro_translations');
    }
};
