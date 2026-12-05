<?php

namespace Database\Seeders;

use App\Models\Promotion;
use Illuminate\Database\Seeder;

class PromotionSeeder extends Seeder
{
    public function run()
    {
        $promotions = [
            [
                'title' => 'New Arrival - Lavender Candles',
                'description' => 'Explore our new Lavender-scented candles for a soothing experience.',
                'media' => 'images/hero.png',
                'is_selected' => true,
            ],
            [
                'title' => 'Handcrafted Artisan Collection',
                'description' => 'Warm natural soy wax blends crafted for calm, cozy spaces.',
                'media' => 'images/hero1.png',
                'is_selected' => true,
            ],
            [
                'title' => 'Signature Aromatherapy Series',
                'description' => 'Discover essential oil candles made to elevate every room.',
                'media' => 'images/hero3.png',
                'is_selected' => true,
            ],
        ];

        foreach ($promotions as $promotion) {
            Promotion::updateOrCreate(
                ['title' => $promotion['title']],
                $promotion
            );
        }
    }
}
