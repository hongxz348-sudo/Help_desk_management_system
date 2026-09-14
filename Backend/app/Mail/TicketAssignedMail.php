<?php

namespace App\Mail;

use App\Models\Ticket;
use Illuminate\Bus\Queueable;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;
use Illuminate\Queue\SerializesModels;

class TicketAssignedMail extends Mailable
{
    use Queueable, SerializesModels;

    public $ticket;

    public function __construct(Ticket $ticket)
    {
        $this->ticket = $ticket;
    }
    public function build()
    {
        return $this->subject('New Ticket Assigned: ' . $this->ticket->subject);
    }
    /**
     * Get the message envelope.
     */

    public function content(): Content
    {
        return new Content(
            view: 'emails.TicketAssignedEmail',
        );
}
    public function envelope(): Envelope
    {
        return new Envelope(
            subject: 'Ticket assingned',
        );
    }

    /**
     * Get the message content definition.
     * Get the attachments for the message.
     *
     * @return array<int, Attachment>
     */
    public function attachments(): array
    {
        return [];
    }
}
