# FixIt RO

Marketplace local pentru meșteri calificați în România: electricieni, instalatori, solar, HVAC, handyman.

## Problema reală

România are un deficit major de forță de muncă calificată. Lista oficială a ocupațiilor deficitare (2026) include electricieni, instalatori, sudori, muncitori în construcții și instalatori de sisteme fotovoltaice. 

Cererea este alimentată de:
- Boom-ul în construcții și renovări
- Expansiunea rapidă a solarului (mii de MW adăugați)
- Salarii atractive (până la 1.500 EUR net pentru meseriași buni)
- Lipsa de încredere: oamenii vor meșteri verificați, nu „recomandări de la vecini”

Platforme generale există (HomeRun, SmallJobs, Brig), dar una specializată pe trades de înaltă cerere, cu focus pe verificare și eficiență, are loc.

## Soluția

Platformă simplă unde:
- Clienții postează lucrări cu detalii clare
- Meșterii verificați trimit oferte
- Booking, plată și recenzii transparente
- Focus pe orașe: București, Cluj, Timișoara, Iași, Brașov

## Monetizare

- Comision 10-15% pe lucrări finalizate
- Abonament lunar pentru meșteri (lead prioritare)
- Featured listings

## Plan de acțiune (30/60/90)

### 1-30: Validare
1. Vorbește cu 15 meșteri (electricieni, instalatori) și 10 proprietari din București.
2. Landing + waitlist.
3. Grupuri Facebook locale de renovări / solar.
4. Verificare de bază a legalității (contracte, GDPR).

### 31-60: MVP
1. Deploy pe Vercel + Supabase.
2. 30 meșteri verificați manual (documente, portofoliu).
3. Primele 20 de lucrări postate.
4. Feedback loop rapid.

### 61-90: Scale
1. Extindere geografică.
2. Integrare plăți.
3. Parteneriate cu firme de solar sau magazine de materiale.
4. Marketing targetat (Google, Facebook groups de proprietari).

## Stack

Același ca SeniorCare: Next.js 15 + Tailwind + Supabase + Vercel.  
KISS, curat, enterprise-grade prin simplitate și scalabilitate nativă Supabase.

## Deploy

1. `npm install`
2. Configurează Supabase
3. `.env.local`
4. `npm run dev` → Vercel

## Extensii ușoare

- Upload poze pentru lucrări
- Chat simplu
- Calendar disponibilitate
- Admin pentru verificare meșteri

Cod foundation solid. Adaugă schema DB și auth, și ești gata de primii clienți. Rezolvă o problemă reală cu cerere clară.