import React, { useEffect, useRef } from "react";

export default function FatherPumpPreview() {
  const audioRef = useRef(null);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = 0.3;
      audioRef.current.play().catch(() => {});
    }
  }, []);

  return (
    <div className="min-h-screen bg-white text-gray-900 p-8 font-[UnifrakturCook,cursive]">
      <audio ref={audioRef} loop>
        <source src="https://cdn.pixabay.com/download/audio/2021/09/06/audio_d88fcf81c0.mp3?filename=solemn-hymn-9983.mp3" type="audio/mpeg" />
      </audio>

      <header className="max-w-5xl mx-auto flex items-center justify-between py-6">
        <div className="flex items-center gap-4">
          <h1 className="text-2xl font-extrabold">FATHER PUMP</h1>
          <p className="text-sm text-gray-600">Ticker: <span className="font-semibold">PRIEST</span></p>
        </div>
        <nav className="text-sm text-gray-600">
          <a href="#mission" className="mr-6">Mission</a>
          <a href="#tokenomics" className="mr-6">Tokenomics</a>
          <a href="#roadmap" className="mr-6">Roadmap</a>
          <a href="#whitepaper" className="mr-6">Whitepaper</a>
          <a href="#links">Links</a>
        </nav>
      </header>

      <main className="max-w-5xl mx-auto space-y-8">
        <section id="mission" className="bg-gray-50 p-6 rounded-xl shadow-sm">
          <h3 className="text-xl font-bold mb-3">Mission</h3>
          <p className="text-gray-700">FATHER PUMP is a memecoin and entertainment project built to combine live showmanship, community-driven content, and creative micro-creator rewards. Livestream runs nightly 7pm–9pm EST until benchmarks allow more freedom.</p>
        </section>

        <section id="tokenomics" className="bg-white p-6 rounded-xl shadow-sm">
          <h3 className="text-xl font-bold mb-3">Tokenomics</h3>
          <ul className="list-disc pl-5 text-gray-700 space-y-2">
            <li>Total supply: 1,000,000,000 $PRIEST</li>
            <li>Penance mechanic: community challenges — shill on X, buy-and-burn tasks, content creation rewards</li>
          </ul>
        </section>

        <section id="roadmap" className="bg-gray-50 p-6 rounded-xl shadow-sm">
          <h3 className="text-xl font-bold mb-3">Roadmap</h3>
          <ol className="list-decimal pl-5 text-gray-700 space-y-2">
            <li>$0 – Launch & first livestream</li>
            <li>$5,000 – Buy pro camera setup</li>
            <li>$7,500 – Hire cameraman, stream in public</li>
            <li>$15,000 – Quit job live on stream</li>
            <li>$20,000 – Donate $1,000 to people in need</li>
          </ol>
        </section>

        <section id="whitepaper" className="bg-white p-6 rounded-xl shadow-sm">
          <h3 className="text-xl font-bold mb-3">Whitepaper</h3>
          <p className="text-gray-700 mb-3">The Father Pump Whitepaper outlines our roadmap, stream investment, stream plans, and marketing/community growth plans — all benchmarked at different creator reward balances and market cap levels.</p>
          <ul className="list-disc pl-5 text-gray-700 space-y-2">
            <li>Streaming upgrades funded via creator rewards (gear, microphones, full-time cameraman, travel, events).</li>
            <li>Benchmarks: $1,000, $2,500, $5,000, $7,500, $10,000, $15,000, $20,000+.</li>
            <li>Marketing stunts tied to market cap (logo tattoo at $1M, car wrap at $3M, etc.).</li>
          </ul>
        </section>

        <section id="links" className="bg-gray-50 p-6 rounded-xl shadow-sm">
          <h3 className="text-xl font-bold">Links</h3>
          <a href="https://x.com/yourhandle" target="_blank" rel="noopener noreferrer" className="underline mr-3">X / Twitter</a>
          <a href="https://pump.fun" target="_blank" rel="noopener noreferrer" className="underline mr-3">pump.fun</a>
          <a href="https://www.tiktok.com/@yourhandle" target="_blank" rel="noopener noreferrer" className="underline">TikTok</a>
        </section>
      </main>

      <footer className="max-w-5xl mx-auto mt-10 text-center text-gray-500 text-xs">Preview site. Replace placeholders before launch.</footer>
    </div>
  );
}