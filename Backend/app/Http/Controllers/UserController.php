<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;

class UserController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        return User::with("role")->paginate(10);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $request->validate([
            'name'=>'required',
            'email'=> 'required|email|unique:users,email',
            'password'=>'required|min:4',
            'role_id'=>'required'
        ]);

        $Created = User::create([
            "name"=>$request->name,
            "email"=>$request->email,
            "password"=>bcrypt($request->password),
            "role_id"=>$request->role_id,
        ]);

        return response()->json($Created,201);
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        $UserById = User::findOrFail($id);
        return response()->json($UserById);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        $UpdateId = User::findOrFail($id);

        $UpdateData = $UpdateId->update([
            "name"=>$request->name,
            "email"=>$request->email,
            "password"=>bcrypt($request->password),
            "role_id"=>$request->role_id
        ]);

        return response()->json($UpdateData,200);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $DeleteId = User::findOrFail($id);
        $DeleteId->delete();

        return response()->json($DeleteId,200);
    }
}
