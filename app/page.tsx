'use client';
// This page needs to be a Client Component because we'll use React hooks (useState, useEffect)

import React, { useState, useEffect } from 'react';
import NoteCard from '@/components/NoteCard';

type Note = {
    id: number;
    title: string;
    body: string;
};


export default function HomePage() {
    // State to store all notes
    const [notes, setNotes] = useState<Note[]>([]);

    // State to handle loading status
    const [loading, setLoading] = useState(true);

    // State to handle error messages
    const [error, setError] = useState<string | null>(null);

    // Fetch notes from JSONPlaceholder API on component mount
    useEffect(() => {
        const fetchNotes = async () => {
            try {
                const res = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=10');
                
                // Limit to 10 notes for simplicity
                if (!res.ok) {
                    throw new Error('Failed to fetch notes');
                }
                
                const data: Note[] = await res.json();
                setNotes(data);   // Save fetched notes to state
            } catch (err: any) {
                setError(err.message); // Handle error
            } finally {
                setLoading(false);    // Stop loading spinner
            }
        };

        //You cannot directly make the useEffect function async, because React expects it to return either nothing or a cleanup function.
        fetchNotes();
    }, []);


    // Callback when user clicks Edit
    const handleEdit = (id: number) => {
        console.log('Edit note with id:', id);
        // Later: redirect to /notes/edit/[id]
    };

    // Callback when user clicks Delete
    const handleDelete = (id: number) => {
        console.log('Delete note with id:', id);
        // Later: call DELETE API and remove note from state
        setNotes((prev) => prev.filter((note) => note.id !== id));
    };


    // Render loading state
    if (loading) return <p className="p-4">Loading notes...</p>;

    // Render error state
    if (error) return <p className="p-4 text-red-500">Error: {error}</p>;


  return (
    <div className="p-8 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">DevNotes</h1>

      {/* List of notes */}
      <div className="grid gap-4 grid-cols-1 md:grid-cols-2">
        {notes.map((note) => (
          <NoteCard
            key={note.id}           
            id={note.id}            
            title={note.title}      
            body={note.body}        
            onEdit={handleEdit}     // Edit callback
            onDelete={handleDelete} // Delete callback
          />
        ))}
      </div>
    </div>
  );
}