<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;

class AuthController extends Controller
{

    public function login(Request $request)
    {
        $request->validate([
            'email' => 'required|email',
            'password' => 'required'
        ]);

        $user = User::where('email', $request->email)->first();

        if (!$user || !Hash::check($request->password, $user->password)) {
            return response()->json([
                'message' => 'Invalid credentials'
            ], 401);
        }

        if ($user->role && isset($user->role->RoleName)) {
            $roleName = $user->role->RoleName;
        } else {
            $roleName = 'Employee';
        }

        $token = $user->createToken('auth_token', [$roleName])->plainTextToken;

        return response()->json([
            'success'=>true,
            'message'=>"Login is Successfully.",
            'access_token' => $token,
            'user' => $user,
            'permission' => $user->RolePermission->pluck('permission_name')
        ], 200);
    }
    public function profile(Request $request)
    {
        return response()->json([
            'user' => $request->user(),
            'permission' => $request->user()->RolePermission
        ]);
    }
}
