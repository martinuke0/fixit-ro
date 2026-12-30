import Link from "next/link";
import { Wrench, Zap, Shield, Star } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen">
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Wrench className="w-8 h-8 text-orange-500" />
            <span className="text-2xl font-bold text-gray-900">FixIt RO</span>
          </div>
          <nav className="flex gap-6">
            <Link href="#services" className="text-gray-600 hover:text-orange-500">Servicii</Link>
            <Link href="/become-pro" className="text-gray-600 hover:text-orange-500">Devino meșter</Link>
            <Link href="/post-job" className="px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600">Postează lucrare</Link>
          </nav>
        </div>
      </header>

      <section className="bg-gradient-to-br from-orange-50 to-amber-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            Meșteri de încredere, când ai nevoie
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Electricieni, instalatori, instalatori fotovoltaice și HVAC sunt pe lista ocupațiilor deficitare. 
            Noi îți aducem profesioniști verificați, cu prețuri clare și recenzii reale.
          </p>
          <div className="flex gap-4 justify-center">
            <Link href="/post-job" className="px-8 py-4 bg-orange-500 text-white text-lg rounded-lg hover:bg-orange-600 font-semibold">
              Postează o lucrare
            </Link>
            <Link href="/become-pro" className="px-8 py-4 bg-white text-orange-500 border-2 border-orange-500 text-lg rounded-lg hover:bg-orange-50 font-semibold">
              Sunt meșter
            </Link>
          </div>
        </div>
      </section>

      <section id="services" className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div className="p-6 border rounded-xl">
            <Zap className="w-10 h-10 text-orange-500 mx-auto mb-3" />
            <h3 className="font-semibold">Electrician</h3>
          </div>
          <div className="p-6 border rounded-xl">
            <Wrench className="w-10 h-10 text-orange-500 mx-auto mb-3" />
            <h3 className="font-semibold">Instalator</h3>
          </div>
          <div className="p-6 border rounded-xl">
            <Shield className="w-10 h-10 text-orange-500 mx-auto mb-3" />
            <h3 className="font-semibold">Solar / HVAC</h3>
          </div>
          <div className="p-6 border rounded-xl">
            <Star className="w-10 h-10 text-orange-500 mx-auto mb-3" />
            <h3 className="font-semibold">Handyman</h3>
          </div>
        </div>
      </section>

      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p>© 2026 FixIt RO. Rezolvăm deficitul de meșteri calificați.</p>
        </div>
      </footer>
    </div>
  );
}