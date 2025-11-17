import { SignIn } from "@stackframe/stack";
import Link from "next/link";

export default function signIn() {
  return (
    <div className="relative flex flex-col justify-center items-center min-h-screen bg-gradient-to-br from-teal-600 to-teal-300">
      <Link
        href="/"
        className="absolute top-4 left-4 p-2 hover:bg-teal-200 rounded-lg transition-colors"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={1.5}
          stroke="currentColor"
          className="size-6 text-white"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18"
          />
        </svg>
      </Link>

      <div className="w-full max-w-md space-y-8 p-8 bg-white/10 backdrop-blur-lg border border-white/20 rounded-3xl shadow-xl">
        <SignIn />
      </div>
    </div>
  );
}
