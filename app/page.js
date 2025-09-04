"use client";
import { useRouter } from "next/navigation";

export default function LandingPage() {
  const router = useRouter();

  return (
    <main className="flex items-center justify-center min-h-screen bg-gradient-to-br from-purple-200 via-pink-100 to-yellow-100 p-4 sm:p-6">
      <div className="bg-white shadow-2xl rounded-3xl p-6 sm:p-10 w-full max-w-lg text-center">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-purple-700 mb-4 sm:mb-6">
          Welcome to EventX
        </h1>
        <p className="text-base sm:text-lg text-gray-700 mb-6 sm:mb-8 px-2 sm:px-0">
          Join us for an amazing experience! Book your tickets now and secure your
          spot at the most exciting event of the year.
        </p>
        <button
          onClick={() => router.push("/book")}
          className="inline-flex items-center justify-center px-6 sm:px-8 py-2 sm:py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold rounded-2xl shadow-lg hover:from-purple-600 hover:to-pink-600 transition-all text-base sm:text-lg w-full sm:w-auto"
        >
          🎟 Book Ticket
        </button>
      </div>
    </main>
  );
}
