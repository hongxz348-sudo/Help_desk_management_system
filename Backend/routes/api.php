<?php

use App\Http\Controllers\AttachmentController;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\CategoryController;
use App\Http\Controllers\CommentTicketController;
use App\Http\Controllers\RoleController;
use App\Http\Controllers\RolePermissionController;
use App\Http\Controllers\TicketController;
use App\Http\Controllers\UserController;
use Illuminate\Support\Facades\Route;

Route::post("/login",[AuthController::class,"login"]);
Route::get('/tickets/download', [TicketController::class, 'downloadFile']);


Route::middleware('auth:sanctum')->group(function () {

    Route::get('/profile', [AuthController::class, 'profile']);

    Route::controller(UserController::class)->prefix("users")->group(function(){
        Route::get("/","index");
        Route::get("/{id}","show");
        Route::post("/create","store");
        Route::put("/update/{id}","update");
        Route::delete("/delete/{id}","destroy");
    });

    Route::controller(RoleController::class)->prefix("role")->group(function(){
        Route::get("/","index");
        Route::post("/create","store");
        Route::get("/detail/{id}","show");
        Route::put("/update/{id}","update");
        Route::delete("/delete/{id}","destroy");
    });

    Route::controller(TicketController::class)->prefix("tickets")->group(function(){
        Route::get("/","index");
        Route::post("/create","store");
        Route::get("/detail/{id}","show");
        Route::put("/update/{id}","update");
        Route::delete("/delete/{id}","destroy");
        Route::get("/status/filter","Filter");
        Route::get("/status/count","GetCount");
    });

    Route::controller(CategoryController::class)->prefix("categories")->group(function(){
        Route::get("/","index");
        Route::post("/create","store");
        Route::put("/update/{id}","update");
        Route::delete("/delete/{id}","destroy");

        Route::get("/chartData","getChartData"); //This rooute using for count tickets in each Categories
    });

    Route::controller(CommentTicketController::class)->prefix("comments")->group(function(){
        Route::get("/{id}","show");
        Route::post("/create","store");
        Route::put("/update/{id}","update");
        Route::delete("/delete/{id}","destroy");
    });

    Route::controller(RolePermissionController::class)->prefix("RolePermission")->group(function(){
        Route::get("/detail/{role_id}","show");
        Route::put("/update/{id}","update");
    });

    Route::controller(AttachmentController::class)->prefix("Attachement")->group(function(){
        Route::delete("/delete/{id}","destroy");
    });

});


