import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col justify-center items-center min-h-screen bg-gradient-to-br from-teal-600 to-teal-300">
      <div className="p-8 mt-10 bg-white/10 backdrop-blur-lg border border-white/20 rounded-3xl shadow-xl flex flex-col  justify-center items-center">
      
        <h1 className="text-4xl text-teal-600 font-bold mb-4">Welcome to Inventory Management App</h1>
        <p className="text-lg text-teal-100">Manage your inventory efficiently and effectively.</p>
      
      <div className="flex justify-center items-center mt-10 gap-8">
        <Link href="/sign-in" className="text-white hover:bg-teal-700  p-2 rounded-xl bg-teal-800 shadow-md px-8 py-3 max-w-md text-center transition-colors duration-300">
          Sign In
        </Link>
        <button className="text-teal-700 hover:bg-teal-800 hover:text-white border px-8 py-3 max-w-md rounded-xl bg-white border-teal-800 shadow-md text-center transition-colors duration-300">Learn More</button>
      </div>
      </div>
      
    </div>
  );
}
