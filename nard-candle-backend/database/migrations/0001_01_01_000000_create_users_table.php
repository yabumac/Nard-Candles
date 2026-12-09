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
        if (!Schema::hasTable('users')) {
            Schema::create('users', function (Blueprint $table) {
                $table->id();
                $table->string('name');
                $table->string('email')->unique();
                $table->timestamp('email_verified_at')->nullable();
                $table->string('password');
                $table->rememberToken();
                $table->timestamps();
            });
        }

        if (!Schema::hasTable('password_reset_tokens')) {
            if (DB::getDriverName() === 'mysql') {
                DB::statement("CREATE TABLE `password_reset_tokens` (
                    `email` varchar(255) NOT NULL PRIMARY KEY,
                    `token` varchar(255) NOT NULL,
                    `created_at` timestamp NULL DEFAULT NULL
                ) DEFAULT CHARACTER SET utf8mb4 COLLATE 'utf8mb4_unicode_ci'");
            } else {
                Schema::create('password_reset_tokens', function (Blueprint $table) {
                    $table->string('email')->primary();
                    $table->string('token');
                    $table->timestamp('created_at')->nullable();
                });
            }
        }

        if (!Schema::hasTable('sessions')) {
            if (DB::getDriverName() === 'mysql') {
                DB::statement("CREATE TABLE `sessions` (
                    `id` varchar(255) NOT NULL PRIMARY KEY,
                    `user_id` bigint unsigned NULL,
                    `ip_address` varchar(45) NULL,
                    `user_agent` text NULL,
                    `payload` longtext NOT NULL,
                    `last_activity` int NOT NULL,
                    INDEX `sessions_user_id_index` (`user_id`),
                    INDEX `sessions_last_activity_index` (`last_activity`)
                ) DEFAULT CHARACTER SET utf8mb4 COLLATE 'utf8mb4_unicode_ci'");
            } else {
                Schema::create('sessions', function (Blueprint $table) {
                    $table->string('id')->primary();
                    $table->foreignId('user_id')->nullable()->index();
                    $table->string('ip_address', 45)->nullable();
                    $table->text('user_agent')->nullable();
                    $table->longText('payload');
                    $table->integer('last_activity')->index();
                });
            }
        }
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('users');
        Schema::dropIfExists('password_reset_tokens');
        Schema::dropIfExists('sessions');
    }
};
