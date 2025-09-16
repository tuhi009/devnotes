'use client'; 
// This tells Next.js that this is a Client Component (can use hooks, onClick, etc.)

import React from 'react';

type NoteCardProps = {
  id: number;                // The unique ID of the note
  title: string;             // The note's title
  body: string;               // The note's content
  onEdit?: (id: number) => void;    // Optional callback when user clicks Edit
  onDelete?: (id: number) => void;  // Optional callback when user clicks Delete
};

const NoteCard: React.FC<NoteCardProps> = ({ id, title, body, onEdit, onDelete }) => {
 return (
     <div className="border rounded-2xl p-4 shadow-sm hover:shadow-md transition">
      {/* Title of the note */}
      <h2 className="text-xl font-semibold mb-2">{title}</h2>

      {/* Body/description of the note */}
      <p className="text-gray-600 mb-4">{body}</p>

      {/* Buttons for edit and delete actions */}
      <div className="flex gap-2">
        <button
          onClick={() => onEdit?.(id)}        // Calls onEdit if provided
          className="px-3 py-1 rounded-md bg-blue-500 text-white hover:bg-blue-600 text-sm"
        >
          Edit
        </button>
        <button
          onClick={() => onDelete?.(id)}      // Calls onDelete if provided
          className="px-3 py-1 rounded-md bg-red-500 text-white hover:bg-red-600 text-sm"
        >
          Delete
        </button>
      </div>
    </div>

 );
};

export default NoteCard;