<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('sso_user_login', function (Blueprint $table) {
            $table->id();
            $table->string('citizen_id', 15);
            $table->bigInteger('mobile')->nullable();
            $table->bigInteger('optional_mobile')->nullable();
            $table->string('email')->nullable();
            $table->string('optional_email')->nullable();
            $table->bigInteger('nid')->nullable();
            $table->string('password', 100);
            $table->integer('status')->default(0);
            $table->rememberToken();
            $table->timestamps();

            $table->index('citizen_id');
            $table->index('mobile');
            $table->index('optional_mobile');
            $table->index('email');
            $table->index('optional_email');
            $table->index('nid');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('sso_user_login');
    }
};
