'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function PostJob() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="bg-white p-8 rounded-xl shadow-lg text-center max-w-md">
          <h2 className="text-2xl font-bold text-green-600 mb-4">Lucrarea a fost postată!</h2>
          <p className="mb-6">Meșteri din zona ta vor trimite oferte în curând.</p>
          <Link href="/" className="text-orange-500 hover:underline">Înapoi</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-2xl mx-auto bg-white p-8 rounded-xl shadow-sm">
        <h1 className="text-3xl font-bold mb-6">Postează o lucrare</h1>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium mb-2">Categorie</label>
            <select className="w-full border rounded-lg px-4 py-3" required>
              <option>Electrician</option>
              <option>Instalator / Plumber</option>
              <option>Instalator panouri solare</option>
              <option>HVAC / Aer condiționat</option>
              <option>Handyman general</option>
              <option>Altceva</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Oraș</label>
            <input type="text" placeholder="București, Cluj..." className="w-full border rounded-lg px-4 py-3" required />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Descriere lucrare</label>
            <textarea rows={5} className="w-full border rounded-lg px-4 py-3" placeholder="Ce trebuie făcut? Include detalii și poze dacă e posibil." required></textarea>
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Buget aproximativ (RON)</label>
            <input type="number" className="w-full border rounded-lg px-4 py-3" placeholder="Opțional" />
          </div>
          <button type="submit" className="w-full bg-orange-500 text-white py-4 rounded-lg font-semibold hover:bg-orange-600">
            Postează
          </button>
        </form>
      </div>
    </div>
  );
}