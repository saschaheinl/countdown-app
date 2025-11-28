import CountdownTimer from "../components/CountdownTimer";

export default function HomePage() {
  const targetIsoString = "2025-12-05T13:00:00Z";
  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800">
      <div className="w-full max-w-3xl mx-4 sm:mx-6 md:mx-auto">
        <div className="backdrop-blur-xl bg-slate-900/60 border border-slate-700/60 rounded-3xl px-6 py-8 sm:px-8 sm:py-10 md:px-10 md:py-12 shadow-2xl shadow-black/60">
            <CountdownTimer targetIsoString={targetIsoString} label="EM Team Qualification 2025" men="BEL vs POL" women="SWE vs FIN"/>
        </div>
      </div>
    </main>
  );
}
