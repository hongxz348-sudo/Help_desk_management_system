<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class RolePermssion extends Model
{
    protected $table ="role_permission";
    protected $fillable = ['role_id',"permission_name"];

    public function role(){
        return  $this->belongsTo(Role::class);
    }
    
}
