<?php

namespace App\Http\Controllers;

use App\Models\Role;
use Illuminate\Http\Request;

class RoleController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        return  Role::all();
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $request->validate([
            'RoleName' => 'required|unique:role,RoleName'
        ]);

        $role = Role::create([
            'RoleName' => $request->RoleName
        ]);

        return response()->json([
            'message' => 'Role created successfully',
            'data' => $role
        ], 201);
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        return Role::findOrFail($id);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        $Role = Role::findOrFail($id);

        $Role->update([
            'RoleName' => $request->RoleName
        ]);

        return response()->json([
            'message'=>true,
            'data'=>$Role
        ],200);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $Role = Role::findOrFail($id);

        $Deleted = $Role->delete();

        return response()->json([
            "message"=>true,
            "delete_data"=> $Deleted
        ]);
    }
}
