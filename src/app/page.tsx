import LoginButton from "@/components/LoginButton";


export default function Home() {
  return (
    <div className="flex flex-col justify-center items-center gap-11 mx:4 md:mx-20 h-screen">
      <h1 className="flex items-center justify-center text-[24px] md:text-[40px] text-center font-semibold">Welcome to Bookmark App</h1>

      <div className="flex flex-col gap-6 md:gap-8">
        <p className="md:text-[24px] text-[20px] font-medium text-center">Sign In to continue</p>
        <LoginButton />
      </div>
    </div>
  );
}
