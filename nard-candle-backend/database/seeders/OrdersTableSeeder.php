<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;

class OrdersTableSeeder extends Seeder
{
    public function run()
    {
        if (DB::table('orders')->count() > 0) {
            return;
        }

        $userId = DB::table('users')->orderBy('id')->value('id') ?? 1;
        $firstProductId = DB::table('products')->orderBy('id')->value('id') ?? 1;
        $secondProductId = DB::table('products')->orderBy('id')->skip(1)->value('id') ?? $firstProductId;

        DB::table('orders')->insert([
            [
                'user_id' => $userId,
                'product_id' => $firstProductId,
                'quantity' => 2,
                'total_amount' => 1160.00,
                'tx_ref' => Str::random(20),
                'status' => 'completed',
                'payment_method' => 'chapa',
                'customer_email' => 'admin@admin.com',
                'customer_name' => 'Admin User',
                'created_at' => now(),
                'updated_at' => now()
            ],
            [
                'user_id' => $userId,
                'product_id' => $secondProductId,
                'quantity' => 1,
                'total_amount' => 520.00,
                'tx_ref' => Str::random(20),
                'status' => 'completed',
                'payment_method' => 'chapa',
                'customer_email' => 'admin@admin.com',
                'customer_name' => 'Admin User',
                'created_at' => now(),
                'updated_at' => now()
            ]
        ]);
    }
}
