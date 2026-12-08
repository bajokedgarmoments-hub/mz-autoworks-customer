<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        // Images are stored here (base64) so both websites share the same pictures.
        Schema::create('media', function (Blueprint $table) {
            $table->id();
            $table->string('mime', 60);
            $table->longText('data');
            $table->timestamps();
        });

        Schema::create('services', function (Blueprint $table) {
            $table->id();
            $table->string('slug', 80)->unique();
            $table->string('name', 150);
            $table->string('short_name', 80)->nullable();
            $table->text('description')->nullable();
            $table->string('price', 120)->default('Price upon inquiry');
            $table->boolean('active')->default(true);
            $table->boolean('featured')->default(false);
            $table->unsignedInteger('sort_order')->default(0);
            $table->foreignId('image_id')->nullable()->constrained('media')->nullOnDelete();
            $table->timestamps();
        });

        Schema::create('gallery_photos', function (Blueprint $table) {
            $table->id();
            $table->string('title', 150);
            $table->string('category', 60)->index();
            $table->foreignId('image_id')->nullable()->constrained('media')->nullOnDelete();
            $table->timestamps();
        });

        Schema::create('bookings', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->nullable()->constrained('users')->nullOnDelete();
            $table->foreignId('service_id')->nullable()->constrained('services')->nullOnDelete();
            $table->string('service_name', 150);
            $table->string('full_name', 120);
            $table->string('contact', 20);
            $table->string('email', 150)->nullable();
            $table->string('vehicle', 120);
            $table->string('vehicle_type', 30);
            $table->date('scheduled_date');
            $table->time('scheduled_time');
            $table->text('notes')->nullable();
            $table->string('status', 20)->default('Pending')->index();
            $table->boolean('hidden_by_customer')->default(false);
            $table->timestamps();

            $table->index(['scheduled_date', 'scheduled_time']);
        });

        Schema::create('business_settings', function (Blueprint $table) {
            $table->id();
            $table->string('name', 60)->unique();
            $table->text('value')->nullable();
            $table->timestamps();
        });

        Schema::create('password_resets', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained('users')->cascadeOnDelete();
            $table->string('token_hash', 64)->unique();
            $table->timestamp('expires_at');
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('password_resets');
        Schema::dropIfExists('business_settings');
        Schema::dropIfExists('bookings');
        Schema::dropIfExists('gallery_photos');
        Schema::dropIfExists('services');
        Schema::dropIfExists('media');
    }
};