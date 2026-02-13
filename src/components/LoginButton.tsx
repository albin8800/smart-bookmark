"use client";

import { supabase } from "@/lib/supabase";

export default function LoginButton() {
    const login = async () => {
        await supabase.auth.signInWithOAuth({
            provider: "google",
            options: {
                redirectTo: `${location.origin}/auth/callback`,
            },
        })
    }
    return(
        <button onClick={login} className="flex gap-2 items-center border border-[#5B5B5B] px-[120px] py-[13px] md:px-[138px] md:py-[13px] rounded-full cursor-pointer">
            <img className="h-5.5 w-5.5" src="/icons/google.svg" alt="" />
            <h1 className="text-[16px] ">Sign In with Google</h1>
        </button>
    )
}