<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Attachment extends Model
{
    protected $fillable = ['ticket_id','user_id','FileName','FilePath','FileType'];

    function ticket (){
        return $this->belongsTo(Ticket::class,'ticket_id');
    }
}
