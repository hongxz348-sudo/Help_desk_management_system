<?php

namespace App\Http\Controllers;

// use App\Mail\TicketAssignedMail;
use App\Models\Attachment;
use App\Models\Ticket;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Mail;

class TicketController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
       $Tickets = Ticket::latest()->select('id', 'Title', 'Status','Description')->take(5)->get();
        return $Tickets;
    }

    /**
     * Store a newly created resource in storage.
     */

    public function store(Request $request)
    {
        $request->validate([
            'title'           => 'required|min:3|max:255',
            'category_id'     => 'required|exists:category,id',
            'description'     => 'nullable|string',
            'priority'        => 'required',
            'status'          => 'nullable',
            'assigned_to'     => 'required|exists:users,id',
            'attachment_file' => 'nullable|array|max:10240', //10MB Uploade File
        ]);

        $ticket = Ticket::create([
            'Title'       => $request->title,
            'category_id' => $request->category_id,
            'Description' => $request->description,
            'Priority'    => $request->priority ?? 'Medium',
            'Status'      => $request->status ?? 'Open',
            'AssignedTo'  => $request->assigned_to ?? 1,
            'user_id'     => Auth::id(), //The user that created ticket
        ]);

        $attachment=[];

        if ($request->hasFile('attachment_file')) {
            foreach($request->file('attachment_file') as $file){

                $exists = Attachment::where('ticket_id', $ticket->id)
                        ->where('FileName', $file->getClientOriginalName())
                        ->exists();

                if ($exists) {
                    continue;
                }

                $path = $file->store("Upload", "public");

                $attachment =  Attachment::create([
                    'ticket_id' => $ticket->id,
                    'user_id'   => Auth::id(),
                    'FileName'  => $file->getClientOriginalName(),
                    'FilePath'  => $path,
                    'FileType'  => $file->getClientMimeType(),
                ]);
            }

        }
        return response()->json([
            'success' => true,
            'message' => 'Ticket and Attachment created successfully',
            'ticket_data' => $ticket,
            'attachment_data' => $attachment
        ], 201);
    }

    public function show(string $id)
    {
        return Ticket::with(['category', 'attachment', 'assigned_staff'])
            ->where('id', $id)
            ->first();
    }

    public function GetCount()
    {
        $user = Auth::user();
        $query = Ticket::query();
        if ($user && $user->role->RoleName !== "admin") {
            $query->where('user_id', Auth::id());
        }
        $allTickets = (clone $query)->count();
        $OpenCount = (clone $query)->where("Status", "Open")->count();
        $progressCount = (clone $query)->where('Status', 'InProgress')->count();
        $closedCount  = (clone $query)->where('Status', 'Closed')->count();
        return response()->json([
            "All" => $allTickets,
            "Open" => $OpenCount,
            "InProgress" => $progressCount,
            "Closed" => $closedCount
        ]);
    }
    public function Filter(Request $request)
    {
        $user = Auth::user();
        $query = Ticket::with(['user', 'attachment']);

        if ($user && $user->role->RoleName !== "admin") {
            $query->where('user_id', Auth::id());
        }

        if ($request->filled('Status')) {
            $query->where('Status', $request->input('Status'));
        }

        $results = $query->latest()->paginate($request->per_page);
        return response()->json($results);
    }
    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {

        $UpateId = Ticket::findOrFail($id);

        $request->validate([
            'title'           => 'required|min:3|max:255',
            'category_id'     => 'required|exists:category,id',
            'description'     => 'nullable|string',
            'priority'        => 'required',
            'status'          => 'nullable',
            'assigned_to'     => 'required|exists:users,id',
            'attachment_file' => 'nullable|array',
        ]);

        $UpateId->update([
            'Title' => $request->title,
            'Category_id' => $request->category_id,
            'Description' => $request->description,
            'Priority' => $request->priority ?? 'Medium',
            'Status' => $request->status ?? 'Open',
            'AssignedTo' => $request->assigned_to,
        ]);


        $AttachmentUpdate = [];
        if ($request->hasFile("attachment_file")) {
            foreach($request->file("attachment_file") as $file){

                $path = $file->store("Upload", "public");
                $AttachmentUpdate[] =  Attachment::create([
                    'ticket_id' => $UpateId->id,
                    'user_id'   => Auth::id(),
                    'FileName'  => $file->getClientOriginalName(),
                    'FilePath'  => $path,
                    'FileType'  => $file->getClientMimeType(),
                ]);
            }
        }

        //Mail Part

        //Send to fixed Email
        // $Email = env('FIXED_SUPPORT_EMAIL');
        // if ($Email) {
        //     Mail::to($Email)->send(new TicketAssignedMail($UpateId));
        // }

        //If the real project
        // $supporter = User::find($ticket->assigned_to);

        // if ($supporter && $supporter->email) {
        //     Mail::to($supporter->email)->send(new TicketAssignedMail($ticket));
        // }

        return response()->json([
            'success'=>true,
            'message' => "Ticket Updated Sucessfully.",
            'Ticket' => $UpateId,
            'Attchments'=> $AttachmentUpdate
        ], 200);


    }

    /**
     * Remove the specified resource from storage.
     */

    public function downloadFile(Request $request)
    {
        $path = $request->query('path');
        $fullPath = storage_path('app/public/'.$path);

        if (file_exists($fullPath)) {
            return response()->download($fullPath);
        }
        return response()->json(['message' => 'File not found on server'], 404);
    }
    public function destroy(string $id)
    {
        $DeleteId = Ticket::findOrFail($id);
        $DeleteId->delete();
        return response()->json([
            "success" => true,
            "message" => "Ticket deleted Completed",
            "delete_data" => $DeleteId
        ], 200);
    }

}
