<?php

namespace App\Http\Controllers;

use App\Models\Category;
use Illuminate\Http\Request;

class CategoryController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        return Category::latest()->get();
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $request->validate([
            'name' => 'required|unique:category,name'
        ]);

        $category = Category::create([
            'name' => $request->name
        ]);

        return response()->json([
            'message' => 'Category created successfully',
            'data' => $category
        ], 201);
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        $category = Category::findOrFail($id);

        $category->update([
            'name' => $request->name,
        ]);
        return response()->json([
            'message' => true,
            'data' => $category
        ], 200);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $DeleteId = Category::findOrFail($id);

        $DeleteId->delete();
        return response()->json([
            "success" => true,
            "message" => "Category deleted Completed",
            "delete_data" => $DeleteId
        ], 200);
    }


    public function getChartData()
    {
        $categories = Category::withCount('tickets')->get();

        $formattedData = $categories->map(function ($category) {
            return [
                'category' => $category->name,
                'count'    => $category->tickets_count
            ];
        });

        return response()->json($formattedData);
    }
}
