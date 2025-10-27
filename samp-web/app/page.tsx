"use client";

import { useState } from "react";
import ServerBrowser from "./components/ServerBrowser";
import JoinInstructions from "./components/JoinInstructions";

export default function Home() {
  const [selectedServer, setSelectedServer] = useState<{
    name: string;
    ip: string;
    port: string;
    players: string;
    mode: string;
  } | null>(null);

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-500 via-red-600 to-purple-700">
      <div className="min-h-screen bg-black/40 backdrop-blur-sm">
        <header className="border-b border-white/10 bg-black/30">
          <div className="container mx-auto px-4 py-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="h-12 w-12 rounded-lg bg-gradient-to-br from-orange-400 to-red-600 flex items-center justify-center text-white font-bold text-xl">
                  SA
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-white">
                    SAMP Server Browser
                  </h1>
                  <p className="text-sm text-gray-300">
                    San Andreas Multiplayer - GTA SA
                  </p>
                </div>
              </div>
              <div className="hidden md:flex items-center gap-4">
                <div className="text-right">
                  <p className="text-sm text-gray-300">Total Players Online</p>
                  <p className="text-2xl font-bold text-white">2,847</p>
                </div>
              </div>
            </div>
          </div>
        </header>

        <main className="container mx-auto px-4 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <ServerBrowser onSelectServer={setSelectedServer} />
            </div>
            <div className="lg:col-span-1">
              <JoinInstructions selectedServer={selectedServer} />
            </div>
          </div>

          <div className="mt-8 bg-black/30 backdrop-blur-sm rounded-xl border border-white/10 p-6">
            <h2 className="text-xl font-bold text-white mb-4">
              Tentang SAMP (San Andreas Multiplayer)
            </h2>
            <div className="space-y-3 text-gray-300">
              <p>
                San Andreas Multiplayer (SAMP) adalah modifikasi multiplayer
                gratis untuk Grand Theft Auto: San Andreas yang memungkinkan
                ribuan pemain bermain bersama secara online.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
                <div className="bg-white/5 rounded-lg p-4 border border-white/10">
                  <div className="text-3xl mb-2">🎮</div>
                  <h3 className="font-semibold text-white mb-1">
                    Gameplay Seru
                  </h3>
                  <p className="text-sm text-gray-400">
                    Berbagai mode permainan dari roleplay hingga deathmatch
                  </p>
                </div>
                <div className="bg-white/5 rounded-lg p-4 border border-white/10">
                  <div className="text-3xl mb-2">👥</div>
                  <h3 className="font-semibold text-white mb-1">
                    Komunitas Besar
                  </h3>
                  <p className="text-sm text-gray-400">
                    Ribuan pemain aktif dari seluruh dunia
                  </p>
                </div>
                <div className="bg-white/5 rounded-lg p-4 border border-white/10">
                  <div className="text-3xl mb-2">🆓</div>
                  <h3 className="font-semibold text-white mb-1">
                    Gratis Selamanya
                  </h3>
                  <p className="text-sm text-gray-400">
                    Download dan mainkan tanpa biaya apapun
                  </p>
                </div>
              </div>
            </div>
          </div>
        </main>

        <footer className="border-t border-white/10 bg-black/30 mt-12">
          <div className="container mx-auto px-4 py-6">
            <div className="text-center text-gray-400 text-sm">
              <p>
                © 2025 SAMP Server Browser. Unofficial fan-made website for San
                Andreas Multiplayer.
              </p>
              <p className="mt-2">
                GTA San Andreas is a trademark of Rockstar Games, Inc.
              </p>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
