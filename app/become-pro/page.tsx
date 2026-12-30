export default function BecomePro() {
  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-2xl mx-auto bg-white p-8 rounded-xl shadow-sm">
        <h1 className="text-3xl font-bold mb-4">Devino meșter pe FixIt</h1>
        <p className="text-gray-600 mb-6">
          Electricienii, instalatorii și meșterii HVAC sunt extrem de căutați. Salariile pot ajunge la 1.500 EUR net. 
          Pe platformă primești clienți organizați, cu cereri clare și plăți sigure.
        </p>
        <ul className="list-disc pl-5 space-y-2 mb-8 text-gray-700">
          <li>Profil verificat și recenzii</li>
          <li>Cereri din zona ta</li>
          <li>Tarife pe care le stabilești tu</li>
          <li>Mai puțin timp pierdut pe telefon și mai mult pe lucrări</li>
        </ul>
        <a href="mailto:hello@fixit.ro?subject=Devino meșter" className="inline-block bg-orange-500 text-white px-8 py-4 rounded-lg font-semibold">
          Aplică
        </a>
      </div>
    </div>
  );
}