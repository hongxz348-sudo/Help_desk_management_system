<?php

namespace App\Http\Controllers;

use App\Models\RolePermssion;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class RolePermissionController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        //
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        //
    }

    /**
     * Display the specified resource.
     */
    public function show(string $role_id)
    {
        return RolePermssion::where("role_id",$role_id)->get();

    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $role_id)
    {
        $request->validate([
          'permissions' => 'required|array',
        ]);

        RolePermssion::where("role_id",$role_id)->delete();

        foreach($request->permissions as $permssion){
            RolePermssion::create([
                'role_id'=>$role_id,
                'permission_name'=> $permssion
            ]);
        }
        return response()->json([
            'success'=>true,
            'message' => 'Permission updated successfully',
            'permission_data'=>$request->permissions,
            'role_update' => $role_id,
            'current_role' =>  Auth::id()
        ]);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        //
    }
}
