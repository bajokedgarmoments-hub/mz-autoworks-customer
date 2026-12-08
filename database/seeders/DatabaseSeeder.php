<?php

namespace Database\Seeders;

use App\Models\BusinessSetting;
use App\Models\GalleryPhoto;
use App\Models\Service;
use App\Models\User;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // Owner account (super admin). Temporary password: Mzworks (must be changed in Settings).
        User::firstOrCreate(
            ['username' => 'shopadmin'],
            [
                'name' => 'Shop Admin',
                'email' => 'shopadmin@mzautoworks.local',
                'password' => 'Mzworks',
                'role' => 'admin',
                'is_super' => true,
                'must_change_password' => true,
            ],
        );

        $services = [
            ['ppf', 'PPF (Paint Protection Film)', 'PPF', 'Clear film that helps protect paint from chips and scratches.', false],
            ['undercoating', 'Undercoating', 'Undercoating', 'Protective coating for the underside of the vehicle against moisture and road wear.', false],
            ['ceramic', 'Ceramic Coating', 'Ceramic Coating', 'Protective layer that adds gloss and eases cleaning.', true],
            ['pms', 'PMS (Preventive Maintenance Service)', 'PMS', 'Routine checks and servicing for reliable driving.', false],
            ['correction', 'Paint Correction', 'Paint Correction', 'Polishing to reduce swirls and light scratches.', false],
            ['carwash', 'Premium Carwash', 'Premium Carwash', 'Careful, thorough wash inside and out.', false],
        ];

        foreach ($services as $i => [$slug, $name, $short, $description, $featured]) {
            Service::firstOrCreate(
                ['slug' => $slug],
                [
                    'name' => $name,
                    'short_name' => $short,
                    'description' => $description,
                    'price' => 'Price upon inquiry',
                    'active' => true,
                    'featured' => $featured,
                    'sort_order' => $i + 1,
                ],
            );
        }

        foreach (BusinessSetting::DEFAULTS as $name => $value) {
            BusinessSetting::firstOrCreate(['name' => $name], ['value' => $value]);
        }

        if (GalleryPhoto::count() === 0) {
            foreach (['Ceramic Coating', 'Paint Correction', 'Premium Carwash', 'PPF', 'Undercoating', 'PMS'] as $category) {
                GalleryPhoto::create(['title' => $category, 'category' => $category]);
            }
        }
    }
}