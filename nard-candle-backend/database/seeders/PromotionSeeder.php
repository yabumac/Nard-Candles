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
                'description' => 'Small-batch beeswax and pure botanicals poured by hand for quiet evenings.',
                'media' => 'images/hero.png',
                'is_selected' => true,
            ],
            [
                'title' => 'Handcrafted Artisan Collection',
                'description' => 'Warm natural wax vessels and unbleached cotton wicks crafted in Addis Ababa.',
                'media' => 'images/hero1.png',
                'is_selected' => true,
            ],
            [
                'title' => 'Signature Aromatherapy Series',
                'description' => 'Slow-burning amber and cedarwood blends poured to soften every room.',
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
