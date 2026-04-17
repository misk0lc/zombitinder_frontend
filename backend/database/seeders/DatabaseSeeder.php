<?php

namespace Database\Seeders;

use App\Models\User;
use App\Models\Profile;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        $users = [
            ['name' => 'Rotting Rick',    'email' => 'rick@zombie.com',      'type' => 'zombie',   'nickname' => 'Rotting Rick',    'bio' => 'Love long walks and fresh brains.', 'age' => 132, 'status' => 'undead'],
            ['name' => 'Zombie Zara',     'email' => 'zara@zombie.com',      'type' => 'zombie',   'nickname' => 'Zombie Zara',     'bio' => 'Looking for someone to share a meal with...literally.', 'age' => 87, 'status' => 'undead'],
            ['name' => 'Dead Dave',       'email' => 'dave@zombie.com',      'type' => 'zombie',   'nickname' => 'Dead Dave',       'bio' => 'I may be dead but my heart still beats...sometimes.', 'age' => 200, 'status' => 'undead'],
            ['name' => 'Survivor Sarah',  'email' => 'sarah@survivor.com',   'type' => 'survivor', 'nickname' => 'Survivor Sarah',  'bio' => 'Running from zombies by day, swiping by night.', 'age' => 28, 'status' => 'alive'],
            ['name' => 'Tough Tom',       'email' => 'tom@survivor.com',     'type' => 'survivor', 'nickname' => 'Tough Tom',       'bio' => 'Armed with a baseball bat and good vibes.', 'age' => 35, 'status' => 'alive'],
            ['name' => 'Lucky Lucy',      'email' => 'lucy@survivor.com',    'type' => 'survivor', 'nickname' => 'Lucky Lucy',      'bio' => 'Somehow still alive. Looking for company.', 'age' => 24, 'status' => 'alive'],
        ];

        foreach ($users as $data) {
            $user = User::create([
                'name'     => $data['name'],
                'email'    => $data['email'],
                'password' => Hash::make('password123'),
            ]);

            Profile::create([
                'user_id'   => $user->id,
                'type'      => $data['type'],
                'nickname'  => $data['nickname'],
                'bio'       => $data['bio'],
                'age'       => $data['age'],
                'status'    => $data['status'],
                'image_url' => 'https://api.dicebear.com/7.x/avataaars/svg?seed=' . urlencode($data['nickname']),
            ]);
        }
    }
}
