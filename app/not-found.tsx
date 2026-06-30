import Link from "next/link";
import Navbar from "@/components/layout/Navbar";

export default function NotFound() {
  return (
    <>
      <Navbar lang="ru" />
      <main className="min-h-screen flex items-center justify-center px-6">
        <div className="text-center">
          <h1 className="text-8xl font-bold font-display text-gradient mb-4">404</h1>
          <p className="text-xl text-white/60 mb-8">Страница не найдена</p>
          <Link
            href="/"
            className="inline-block px-8 py-3 rounded-full text-white font-medium transition-all hover:shadow-lg hover:shadow-purple-500/20"
            style={{ background: "linear-gradient(135deg, #6c5ce7, #00cec9)" }}
          >
            На главную
          </Link>
        </div>
      </main>
    </>
  );
}
