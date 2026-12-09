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
                'title' => 'Sculpted Light & Quiet Rituals',
                'description' => 'Small-batch golden beeswax, raw botanicals, and unbleached cotton wicks poured slowly by hand.',
                'media' => 'images/hero.png',
                'is_selected' => true,
            ],
        ];

        Promotion::where('media', '!=', 'images/hero.png')->update(['is_selected' => false]);

        foreach ($promotions as $promotion) {
            Promotion::updateOrCreate(
                ['title' => $promotion['title']],
                $promotion
            );
        }
    }
}
