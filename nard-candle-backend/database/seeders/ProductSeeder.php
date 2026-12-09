<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\Product;

class ProductSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run()
    {
        $products = [
            [
                'name' => 'Lavender Bliss',
                'image' => 'images/candle1.jpg',
                'price' => 1500,
                'description' => 'Soothing notes of highland lavender, white tea, and soft beeswax poured into matte ceramic.',
                'category_id' => 1
            ],
            [
                'name' => 'Vanilla Dream',
                'image' => 'images/candle4.jpg',
                'price' => 1400,
                'description' => 'Warm Madagascar vanilla bean folded with oat milk and amber in a sculpted beeswax pillar.',
                'category_id' => 2
            ],
            [
                'name' => 'Citrus Sunrise',
                'image' => 'images/candle3.jpg',
                'price' => 1300,
                'description' => 'Bright bergamot zest, pressed sweet orange, and sunlit neroli in warm terracotta clay.',
                'category_id' => 1
            ],
            [
                'name' => 'Ocean Breeze',
                'image' => 'images/candle5.jpg',
                'price' => 1600,
                'description' => 'Crisp mineral sea salt, sun-bleached driftwood, and wild white sage in matte stoneware.',
                'category_id' => 2
            ],
            [
                'name' => 'Rose Garden',
                'image' => 'images/candle9.jpg',
                'price' => 1800,
                'description' => 'Velvet damask rose petals balanced with peony and soft sandalwood in muted sage clay.',
                'category_id' => 1
            ],
            [
                'name' => 'Spiced Apple',
                'image' => 'images/candle6.jpg',
                'price' => 1200,
                'description' => 'Crisp orchard apple, warm clove bud, and crushed cinnamon poured into chestnut amber glass.',
                'category_id' => 2
            ],
            [
                'name' => 'Eucalyptus Mint',
                'image' => 'images/candle2.jpg',
                'price' => 1700,
                'description' => 'Cool steamed eucalyptus, crushed spearmint leaf, and smoky oak in translucent walnut glass.',
                'category_id' => 1
            ],
            [
                'name' => 'Pumpkin Spice',
                'image' => 'images/candle7.jpg',
                'price' => 1500,
                'description' => 'Toasted nutmeg, golden beeswax honeycomb, and brown sugar hearth warmth.',
                'category_id' => 2
            ],
            [
                'name' => 'Tropical Paradise',
                'image' => 'images/botanical_duo.jpg',
                'price' => 1900,
                'description' => 'Warm neroli blossom, ylang-ylang, and creamy coconut milk poured into dual ceramic vessels.',
                'category_id' => 1
            ],
            [
                'name' => 'Sandalwood Serenity',
                'image' => 'images/candle8.jpg',
                'price' => 2000,
                'description' => 'Earthy Mysore sandalwood, frankincense resin, and smoked oak in textured espresso stoneware.',
                'category_id' => 2
            ],
            [
                'name' => 'Cedarwood Hearth',
                'image' => 'images/linen_gift.jpg',
                'price' => 2000,
                'description' => 'Aged atlas cedar, earthy vetiver root, and warm amber presented with keepsake linen ribbon.',
                'category_id' => 2
            ]
        ];

        // Safely point existing catalog rows to cohesive warm stone-plaster candle imagery in-place
        $legacyMap = [
            'Lavender Bliss' => ['image' => 'images/candle1.jpg', 'price' => 1500],
            'Vanilla Dream' => ['image' => 'images/candle4.jpg', 'price' => 1400],
            'Citrus Sunrise' => ['image' => 'images/candle3.jpg', 'price' => 1300],
            'Ocean Breeze' => ['image' => 'images/candle5.jpg', 'price' => 1600],
            'Rose Garden' => ['image' => 'images/candle9.jpg', 'price' => 1800],
            'Spiced Apple' => ['image' => 'images/candle6.jpg', 'price' => 1200],
            'Eucalyptus Mint' => ['image' => 'images/candle2.jpg', 'price' => 1700],
            'Pumpkin Spice' => ['image' => 'images/candle7.jpg', 'price' => 1500],
            'Tropical Paradise' => ['image' => 'images/botanical_duo.jpg', 'price' => 1900],
            'Sandalwood Serenity' => ['image' => 'images/candle8.jpg', 'price' => 2000],
            'Cedarwood Hearth' => ['image' => 'images/linen_gift.jpg', 'price' => 2000],
        ];

        Product::where('image', 'images/candle7.jpg')
            ->where('name', 'Sandalwood Serenity')
            ->update(['name' => 'Cedarwood Hearth']);

        foreach ($products as $product) {
            $existing = Product::where('name', $product['name'])->first();
            if ($existing) {
                $existing->update($product);
            } else {
                Product::create($product);
            }
        }

        // Convert any remaining legacy USD-scale product or cart prices (< 100) by adding 2 zeros cleanly
        Product::where('price', '>', 0)
            ->where('price', '<', 100)
            ->get()
            ->each(function ($item) {
                $item->price = floor((float) $item->price) * 100;
                $item->save();
            });

        \App\Models\CartItem::where('price', '>', 0)
            ->where('price', '<', 100)
            ->get()
            ->each(function ($cartItem) {
                $cartItem->price = floor((float) $cartItem->price) * 100;
                $cartItem->save();
            });
    }

}
