<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\FeaturedProduct;

class FeaturedProductsSeeder extends Seeder
{
    public function run()
    {
        $candles = [
            ['name' => 'Lavender Bliss', 'image' => 'images/candle1.jpg'],
            ['name' => 'Vanilla Dream', 'image' => 'images/candle2.jpg'],
            ['name' => 'Citrus Sunrise', 'image' => 'images/candle3.jpg'],
            ['name' => 'Rose Elegance', 'image' => 'images/candle4.jpg'],
            ['name' => 'Jasmine Whisper', 'image' => 'images/candle5.jpg'],
            ['name' => 'Minty Fresh', 'image' => 'images/candle6.jpg'],
            ['name' => 'Cedarwood Calm', 'image' => 'images/candle7.jpg'],
            ['name' => 'Amber Spice', 'image' => 'images/candle8.jpg'],
            ['name' => 'Sweet Pea', 'image' => 'images/candle9.jpg'],
        ];

        foreach ($candles as $candle) {
            FeaturedProduct::updateOrCreate(
                ['name' => $candle['name']],
                ['image' => $candle['image']]
            );
        }
    }
}
