"use client"

import { useState } from "react"
import { supabase } from "@/lib/supabase"

type Bookmark = {
  id: string
  title: string
  url: string
  user_id: string
  created_at: string
}

export default function BookmarkForm({
  user,
  onAdd,
}: {
  user: { id: string }
  onAdd?: (bookmark: Bookmark) => void
}) {
  const [title, setTitle] = useState("")
  const [url, setUrl] = useState("")
  const [loading, setLoading] = useState(false)

  const handleSubmit = async () => {
    if (!title || !url) return

    setLoading(true)

    const { data, error } = await supabase
      .from("bookmarks")
      .insert({
        title,
        url,
        user_id: user.id,
      })
      .select()
      .single()

    setLoading(false)

    if (error) {
      console.error(error)
      return
    }

   
    if (onAdd) {
      onAdd(data)
    }

    setTitle("")
    setUrl("")
  }

  return (
    <div className="mb-6">
      <input
        className="border p-2 w-full mb-2"
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <input
        className="border p-2 w-full mb-2"
        placeholder="URL"
        value={url}
        onChange={(e) => setUrl(e.target.value)}
      />

      <button
        onClick={handleSubmit}
        disabled={loading}
        className="bg-blue-500 text-white px-4 py-2"
      >
        {loading ? "Adding..." : "Add Bookmark"}
      </button>
    </div>
  )
}
