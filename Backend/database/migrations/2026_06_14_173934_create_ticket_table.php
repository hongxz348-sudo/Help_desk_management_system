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
        Schema::create('ticket', function (Blueprint $table) {
            $table->id();
            $table->string("Title");
            $table->foreignId("category_id")
                ->references("id")
                ->on('category');
            $table->text("Description");
            $table->enum("Priority",["High","Medium","Low"])->default("Medium");
            $table->enum("Status",["Open","InProgress","Closed"])->default("Open");
            $table->foreignId("user_id")
                ->references("id")
                ->on('users');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('ticket');
    }
};
