<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Ticket extends Model
{
    protected $table="ticket";
    protected $fillable = ["Title","category_id","Description","Priority","Status","user_id","AssignedTo"];

    public function user(){
        return $this->belongsTo(User::class);
    }
    public function category(){
        return $this->belongsTo(Category::class);
    }
    public function attachment(){
        return $this->hasMany(Attachment::class,'ticket_id');
    }
    public function assigned_staff()
    {
        return $this->belongsTo(User::class, 'AssignedTo');
    }

    public function TicketCommnet(){
        return $this->hasMany(TicketComment::class);
    }
}
