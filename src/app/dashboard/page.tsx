import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import BookmarkForm from "@/components/BookmarkForm";
import BookmarkList from "@/components/BookmarkList";

export default async function DashboardPage() {
  const cookieStore = await cookies();

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        get(name: string) {
          return cookieStore.get(name)?.value;
        },
      },
    },
  );

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error || !user) {
    redirect("/");
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow p-4 flex justify-between items-center">
        <h1 className="text-xl font-bold">Smart Bookmark Manager</h1>

        <div className="flex items-center gap-4">
          <span className="text-sm text-gray-600">{user.email}</span>

          <form action="/auth/logout" method="post">
            <button
              type="submit"
              className="bg-red-500 text-white px-4 py-2 rounded"
            >
              Logout
            </button>
          </form>
        </div>
      </header>

      <main className="max-w-xl mx-auto p-6">
        <BookmarkList user={user} />
      </main>
    </div>
  );
}
