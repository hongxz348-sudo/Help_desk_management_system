<?php

namespace App\Http\Controllers;

use App\Models\TicketComment;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class CommentTicketController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {

    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $request->validate([
            'ticket_id'=>'required',
            'body'=>'required|max:255',
            'parent_id'=>'nullable'
        ]);
        $Comment = TicketComment::create([
            'ticket_id'=>$request->ticket_id,
            'user_id'=>Auth::id(),
            'body'=>$request->body,
            'parent_id'=>$request->parent_id  //This the  comment that we reply to
        ]);
        return response()->json([
            "message"=>"The Comment Created",
            "Comment"=>$Comment
        ],200);
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        $Comments = TicketComment::with("user")->where('ticket_id', $id)->latest()->get();
        return response()->json([
            "Comment" => $Comments
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {

        $Comment = TicketComment::findOrFail($id);
        $Comment->update([
            'body'=>$request->body
        ]);
        return response()->json([
            "message"=>"The updated Created",
            "Comment"=>$Comment
        ],200);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $Comment = TicketComment::findOrFail($id);
        $Comment->delete();
        return response()->json([
            "message"=>"The Comment Created",
            "Comment"=>$Comment
        ],200);
    }
}
