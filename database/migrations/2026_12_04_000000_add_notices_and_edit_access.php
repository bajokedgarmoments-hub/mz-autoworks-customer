<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        // Admin accounts can be full access (true) or view-only (false).
        Schema::table('users', function (Blueprint $table) {
            $table->boolean('can_edit')->default(true)->after('is_super');
        });

        // Messages shown to customers (for example: "Your booking was confirmed").
        Schema::create('notices', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained('users')->cascadeOnDelete();
            $table->foreignId('booking_id')->nullable()->constrained('bookings')->nullOnDelete();
            $table->string('title', 150);
            $table->text('message');
            $table->timestamp('read_at')->nullable();
            $table->timestamps();

            $table->index(['user_id', 'read_at']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('notices');

        Schema::table('users', function (Blueprint $table) {
            $table->dropColumn('can_edit');
        });
    }
};