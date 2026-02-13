"use client"

import { useEffect, useState } from "react"
import { supabase } from "@/lib/supabase"
import BookmarkForm from "./BookmarkForm"

type Bookmark = {
  id: string
  title: string
  url: string
  user_id: string
  created_at: string
}

export default function BookmarkList({
  user,
}: {
  user: { id: string }
}) {
  const [bookmarks, setBookmarks] = useState<Bookmark[]>([])

  // fetch bookmarks
  const fetchBookmarks = async () => {
    const { data } = await supabase
      .from("bookmarks")
      .select("*")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false })

    if (data) setBookmarks(data)
  }

useEffect(() => {
  let channel: any;

  const setupRealtime = async () => {
    // Ensure session exists first
    const {
      data: { session },
    } = await supabase.auth.getSession();

    if (!session) {
      console.log("No session yet, skipping realtime");
      return;
    }

    // fetch initial bookmarks
    await fetchBookmarks();

    // subscribe AFTER session confirmed
    channel = supabase
      .channel("bookmarks-realtime")
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "bookmarks",
          filter: `user_id=eq.${user.id}`,
        },
        (payload) => {
          console.log("Realtime payload:", payload);

          if (payload.eventType === "INSERT") {
            const newBookmark = payload.new as Bookmark;

            setBookmarks((prev) => {
              if (prev.find((b) => b.id === newBookmark.id)) return prev;
              return [newBookmark, ...prev];
            });
          }

          if (payload.eventType === "DELETE") {
            const deletedId = payload.old.id;

            setBookmarks((prev) =>
              prev.filter((b) => b.id !== deletedId)
            );
          }
        }
      )
      .subscribe((status) => {
        console.log("Realtime status:", status);
      });
  };

  setupRealtime();

  return () => {
    if (channel) {
      supabase.removeChannel(channel);
    }
  };
}, [user.id]);


  // FIX: this updates first tab instantly
  const handleAdd = (bookmark: Bookmark) => {
    setBookmarks((prev) => {
      if (prev.find((b) => b.id === bookmark.id)) return prev
      return [bookmark, ...prev]
    })
  }

  const handleDelete = async (id: string) => {
    setBookmarks((prev) => prev.filter((b) => b.id !== id))

    await supabase
      .from("bookmarks")
      .delete()
      .eq("id", id)
  }

  return (
    <div>

      {/* ✅ THIS LINE FIXES YOUR PROBLEM */}
      <BookmarkForm user={user} onAdd={handleAdd} />

      {bookmarks.map((b) => (
        <div
  key={b.id}
  className="bg-white border border-gray-200 rounded-lg px-4 py-3 mb-3
             flex items-center justify-between
             hover:border-gray-300 hover:shadow-sm
             transition-all duration-200"
>
  {/* Left section */}
  <div className="flex items-center gap-3 min-w-0">

   

    {/* Title + URL */}
    <div className="flex flex-col min-w-0">

      <a
        href={b.url}
        target="_blank"
        rel="noopener noreferrer"
        className="text-gray-800 font-medium hover:text-blue-600 transition truncate"
      >
        {b.title}
      </a>

      <p className="text-gray-400 text-sm truncate">
        {b.url}
      </p>

    </div>
  </div>

  {/* Delete button */}
  <button
    onClick={() => handleDelete(b.id)}
    className="text-sm text-gray-400 hover:text-red-500
               transition-colors duration-200"
  >
    Delete
  </button>

</div>

      ))}

    </div>
  )
}
