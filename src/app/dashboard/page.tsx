import { createServerClient } from "@supabase/ssr"
import { cookies } from "next/headers"
import { redirect } from "next/navigation"
import BookmarkForm from "@/components/BookmarkForm"
import BookmarkList from "@/components/BookmarkList"

export default async function DashboardPage() {
  // ✅ get cookie store (async in Next.js 15)
  const cookieStore = await cookies()

  // ✅ create supabase server client
  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        get(name: string) {
          return cookieStore.get(name)?.value
        },
      },
    }
  )

  // ✅ get logged in user
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser()

  // ✅ protect route
  if (error || !user) {
    redirect("/")
  }

  // ✅ render dashboard
  return (
    <div className="min-h-screen bg-gray-50">
      
      {/* Header */}
      <header className="bg-white shadow p-4 flex justify-between items-center">
        <h1 className="text-xl font-bold">
          Smart Bookmark Manager
        </h1>

        <div className="flex items-center gap-4">
          <span className="text-sm text-gray-600">
            {user.email}
          </span>

          {/* Logout button */}
          <form action="/auth/logout" method="post">
            <button className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600">
              Logout
            </button>
          </form>
        </div>
      </header>


      {/* Main Content */}
      <main className="max-w-xl mx-auto p-6">

        {/* Bookmark List */}
        <BookmarkList user={user} />

      </main>

    </div>
  )
}
