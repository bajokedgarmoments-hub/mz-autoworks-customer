<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Notice extends Model
{
    protected $table = 'notices';

    protected $fillable = ['user_id', 'booking_id', 'title', 'message', 'read_at'];

    protected $casts = [
        'read_at' => 'datetime',
    ];

    /** What the customer website shows. */
    public function payload(): array
    {
        return [
            'id' => $this->id,
            'title' => $this->title,
            'message' => $this->message,
            'read' => $this->read_at !== null,
            'when' => $this->created_at->diffForHumans(),
        ];
    }
}