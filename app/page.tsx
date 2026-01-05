"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";

export default function Home() {
  const words = ["Colleague", "Friend", "Partner"];
  const [currentWord, setCurrentWord] = useState(0);
  const [humans] = useState(() => {
    const all = Array.from({ length: 24 }, (_, i) => i + 1);
    const shuffled = all.sort(() => Math.random() - 0.5);
    return shuffled;
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentWord((prev) => (prev + 1) % words.length);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  return (
    <main className="min-h-screen flex flex-col bg-gradient-to-br from-secondary/20 via-primary/20 to-accent/20 relative overflow-hidden">
      {/* Background Humans */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 flex items-end opacity-15 pointer-events-none" style={{ width: '200%' }}>
        {humans.map((num, i) => (
          <Image
            key={i}
            src={`/illustrations/Humaaans/standing-${num}.svg`}
            alt=""
            width={200}
            height={300}
            className="-mx-10 flex-shrink-0"
            style={{ transform: `rotate(${(i % 3 - 1) * 2}deg)` }}
          />
        ))}
      </div>

      <header className="fixed top-4 left-1/2 -translate-x-1/2 z-20 w-auto">
        <div className="glass rounded-full px-8 py-3 shadow-xl">
          <h1 className="text-2xl font-bold text-primary drop-shadow-lg whitespace-nowrap">From, Yours</h1>
        </div>
      </header>

      <section className="flex-1 flex items-center justify-center px-4 relative z-10 pt-20">
        <div className="max-w-2xl text-center space-y-6">
          <h2 className="text-3xl font-bold tracking-tight drop-shadow-xl">
            For Your<span className="animate-blink">:</span>
          </h2>
          <div className="h-24 flex items-center justify-center overflow-visible">
            <h3
              key={currentWord}
              className="text-6xl font-bold bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent drop-shadow-2xl animate-fade-in pb-2"
            >
              {words[currentWord]}
            </h3>
          </div>
          <p className="text-xl text-muted-foreground drop-shadow-md pt-4">
            Create beautiful, personalized cards for congratulations, well wishes, thank yous, and postcards from your travels.
          </p>
          <div className="pt-8">
            <Link href="/create">
              <div className="group relative glass rounded-3xl p-12 cursor-pointer transition-all duration-500 hover:shadow-2xl hover:scale-105 max-w-md mx-auto opacity-80 hover:opacity-100">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-secondary/10 to-accent/10 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="relative">
                  <h3 className="text-3xl font-bold text-primary mb-2">Create Your Card</h3>
                  <p className="text-muted-foreground">Start crafting something special</p>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/20 backdrop-blur-md bg-white/30 py-8 relative z-10">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          © 2024 From Yours. Made with care.
        </div>
      </footer>
    </main>
  );
}
