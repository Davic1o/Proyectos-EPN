<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\User;
use Illuminate\Support\Facades\Hash;

class UserSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Usuario Administrador
        $admin = User::firstOrCreate(
            ['email' => 'admin@epn.edu.ec'],
            [
                'name' => 'Administrador',
                'email' => 'admin@admin.com',
                'password' => Hash::make('admin1234'),
                'role' => 'Administrador',
                'email_verified_at' => now(),
            ]
        );

        if ($admin->wasRecentlyCreated) {
            $this->command->info('✓ Usuario Administrador creado exitosamente');
        } else {
            $this->command->info('✓ Usuario Administrador ya existe');
        }

        // Usuario Normal (opcional - para pruebas)
        $usuario = User::firstOrCreate(
            ['email' => 'usuario@epn.edu.ec'],
            [
                'name' => 'Usuario Normal',
                'email' => 'usuario@epn.edu.ec',
                'password' => Hash::make('usuario123'),
                'role' => 'Usuario',
                'email_verified_at' => now(),
            ]
        );

        if ($usuario->wasRecentlyCreated) {
            $this->command->info('✓ Usuario Normal creado exitosamente');
        }

        // Usuario Investigador (opcional - para pruebas)
        $investigador = User::firstOrCreate(
            ['email' => 'investigador@epn.edu.ec'],
            [
                'name' => 'Investigador',
                'email' => 'investigador@epn.edu.ec',
                'password' => Hash::make('investigador123'),
                'role' => 'Investigador',
                'email_verified_at' => now(),
            ]
        );

        if ($investigador->wasRecentlyCreated) {
            $this->command->info('✓ Usuario Investigador creado exitosamente');
        }

        // Mostrar información de acceso
        $this->command->newLine();
        $this->command->info('═══════════════════════════════════════════════════');
        $this->command->info('  CREDENCIALES DE ACCESO');
        $this->command->info('═══════════════════════════════════════════════════');
        $this->command->newLine();
        $this->command->info('👤 Administrador:');
        $this->command->warn('   Email: admin@epn.edu.ec');
        $this->command->warn('   Password: admin123');
        $this->command->newLine();
        $this->command->info('👤 Usuario Normal:');
        $this->command->warn('   Email: usuario@epn.edu.ec');
        $this->command->warn('   Password: usuario123');
        $this->command->newLine();
        $this->command->info('👤 Investigador:');
        $this->command->warn('   Email: investigador@epn.edu.ec');
        $this->command->warn('   Password: investigador123');
        $this->command->newLine();
        $this->command->info('═══════════════════════════════════════════════════');
    }
}
