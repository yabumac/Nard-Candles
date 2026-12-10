<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;
use Database\Seeders\ProductSeeder;
use Database\Seeders\PostSeeder;

return new class extends Migration
{
    /**
     * Normalize any remaining legacy <100 USD prices into whole Ethiopian Birr and
     * ensure curated candle catalog & blog journal posts are populated cleanly.
     */
    public function up(): void
    {
        if (Schema::hasTable('products')) {
            DB::table('products')
                ->where('price', '>', 0)
                ->where('price', '<', 100)
                ->orderBy('id')
                ->get()
                ->each(function ($product) {
                    DB::table('products')
                        ->where('id', $product->id)
                        ->update([
                            'price' => floor((float) $product->price) * 100,
                            'updated_at' => now(),
                        ]);
                });

            if (class_exists(ProductSeeder::class)) {
                (new ProductSeeder())->run();
            }
        }

        if (Schema::hasTable('cart_items')) {
            DB::table('cart_items')
                ->where('price', '>', 0)
                ->where('price', '<', 100)
                ->orderBy('id')
                ->get()
                ->each(function ($item) {
                    DB::table('cart_items')
                        ->where('id', $item->id)
                        ->update([
                            'price' => floor((float) $item->price) * 100,
                            'updated_at' => now(),
                        ]);
                });
        }

        if (Schema::hasTable('orders')) {
            DB::table('orders')
                ->where('total_amount', '>', 0)
                ->where('total_amount', '<', 100)
                ->orderBy('id')
                ->get()
                ->each(function ($order) {
                    DB::table('orders')
                        ->where('id', $order->id)
                        ->update([
                            'total_amount' => floor((float) $order->total_amount) * 100,
                            'updated_at' => now(),
                        ]);
                });
        }

        if (Schema::hasTable('posts') && class_exists(PostSeeder::class)) {
            (new PostSeeder())->run();
        }
    }

    /**
     * Reverse is non-destructive; legacy prices are intentionally kept in Birr.
     */
    public function down(): void
    {
        // Intentionally left non-destructive
    }
};
