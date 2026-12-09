<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        if (!Schema::hasTable('cache')) {
            if (DB::getDriverName() === 'mysql') {
                DB::statement("CREATE TABLE `cache` (
                    `key` varchar(255) NOT NULL PRIMARY KEY,
                    `value` mediumtext NOT NULL,
                    `expiration` int NOT NULL
                ) DEFAULT CHARACTER SET utf8mb4 COLLATE 'utf8mb4_unicode_ci'");
            } else {
                Schema::create('cache', function (Blueprint $table) {
                    $table->string('key')->primary();
                    $table->mediumText('value');
                    $table->integer('expiration');
                });
            }
        }

        if (!Schema::hasTable('cache_locks')) {
            if (DB::getDriverName() === 'mysql') {
                DB::statement("CREATE TABLE `cache_locks` (
                    `key` varchar(255) NOT NULL PRIMARY KEY,
                    `owner` varchar(255) NOT NULL,
                    `expiration` int NOT NULL
                ) DEFAULT CHARACTER SET utf8mb4 COLLATE 'utf8mb4_unicode_ci'");
            } else {
                Schema::create('cache_locks', function (Blueprint $table) {
                    $table->string('key')->primary();
                    $table->string('owner');
                    $table->integer('expiration');
                });
            }
        }
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('cache');
        Schema::dropIfExists('cache_locks');
    }
};
