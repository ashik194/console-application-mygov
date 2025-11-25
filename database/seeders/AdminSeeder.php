<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class AdminSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        //
        User::create([
            'citizen_id'    => substr(bin2hex(random_bytes(7)), 0, 13),
            'email'         => 'testadmin@mail.com',
            'mobile'        => '10123456789',
            'role'          => 'admin',
            'nid'           => '10123456789',
            'password'      => Hash::make(12345678),
        ]);
    }
}
