"use client";

import { useState } from "react";

interface JoinInstructionsProps {
  selectedServer: {
    name: string;
    ip: string;
    port: string;
    players: string;
    mode: string;
  } | null;
}

export default function JoinInstructions({
  selectedServer,
}: JoinInstructionsProps) {
  const [copied, setCopied] = useState(false);

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6">
      {selectedServer && (
        <div className="bg-gradient-to-br from-orange-500 to-red-600 rounded-xl p-6 text-white">
          <h3 className="text-lg font-bold mb-4">Server Terpilih</h3>
          <div className="space-y-2 bg-black/20 rounded-lg p-4">
            <div>
              <p className="text-sm text-orange-100">Nama Server</p>
              <p className="font-semibold">{selectedServer.name}</p>
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-orange-100">IP Address</p>
                <p className="font-mono font-semibold">
                  {selectedServer.ip}:{selectedServer.port}
                </p>
              </div>
              <button
                onClick={() =>
                  copyToClipboard(`${selectedServer.ip}:${selectedServer.port}`)
                }
                className="px-3 py-1 bg-white/20 hover:bg-white/30 rounded-lg text-sm font-medium transition-colors"
              >
                {copied ? "✓ Copied!" : "Copy"}
              </button>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-orange-100">Players</p>
                <p className="font-semibold">{selectedServer.players}</p>
              </div>
              <div>
                <p className="text-sm text-orange-100">Mode</p>
                <p className="font-semibold">{selectedServer.mode}</p>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="bg-black/30 backdrop-blur-sm rounded-xl border border-white/10 p-6">
        <h3 className="text-xl font-bold text-white mb-4">
          Cara Bergabung ke Server
        </h3>
        
        <div className="space-y-4">
          <div className="flex gap-4">
            <div className="flex-shrink-0 w-8 h-8 rounded-full bg-orange-500 flex items-center justify-center text-white font-bold">
              1
            </div>
            <div>
              <h4 className="font-semibold text-white mb-1">
                Download SAMP Client
              </h4>
              <p className="text-sm text-gray-300 mb-2">
                Download dan install SAMP client dari website resmi
              </p>
              <a
                href="https://sa-mp.mp/downloads/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block px-4 py-2 bg-orange-500 hover:bg-orange-600 text-white rounded-lg text-sm font-medium transition-colors"
              >
                Download SAMP 0.3.7
              </a>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="flex-shrink-0 w-8 h-8 rounded-full bg-orange-500 flex items-center justify-center text-white font-bold">
              2
            </div>
            <div>
              <h4 className="font-semibold text-white mb-1">
                Install GTA San Andreas
              </h4>
              <p className="text-sm text-gray-300">
                Pastikan Anda sudah memiliki GTA San Andreas terinstall di
                komputer Anda. SAMP memerlukan game original atau versi clean.
              </p>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="flex-shrink-0 w-8 h-8 rounded-full bg-orange-500 flex items-center justify-center text-white font-bold">
              3
            </div>
            <div>
              <h4 className="font-semibold text-white mb-1">
                Jalankan SAMP Launcher
              </h4>
              <p className="text-sm text-gray-300">
                Buka SAMP launcher dari desktop atau folder instalasi SAMP
              </p>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="flex-shrink-0 w-8 h-8 rounded-full bg-orange-500 flex items-center justify-center text-white font-bold">
              4
            </div>
            <div>
              <h4 className="font-semibold text-white mb-1">
                Tambahkan Server
              </h4>
              <p className="text-sm text-gray-300 mb-2">
                Di SAMP launcher, klik "Add Server" atau tekan tombol "Add
                Server to Favorites"
              </p>
              {selectedServer && (
                <div className="bg-white/5 border border-white/10 rounded-lg p-3">
                  <p className="text-xs text-gray-400 mb-1">
                    Masukkan IP dan Port:
                  </p>
                  <p className="font-mono text-white font-semibold">
                    {selectedServer.ip}:{selectedServer.port}
                  </p>
                </div>
              )}
            </div>
          </div>

          <div className="flex gap-4">
            <div className="flex-shrink-0 w-8 h-8 rounded-full bg-orange-500 flex items-center justify-center text-white font-bold">
              5
            </div>
            <div>
              <h4 className="font-semibold text-white mb-1">
                Connect ke Server
              </h4>
              <p className="text-sm text-gray-300">
                Pilih server dari daftar dan klik "Connect" untuk mulai bermain!
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-black/30 backdrop-blur-sm rounded-xl border border-white/10 p-6">
        <h3 className="text-lg font-bold text-white mb-3">
          Persyaratan Sistem
        </h3>
        <div className="space-y-2 text-sm text-gray-300">
          <div className="flex items-start gap-2">
            <span className="text-orange-500">•</span>
            <span>OS: Windows XP/Vista/7/8/10/11</span>
          </div>
          <div className="flex items-start gap-2">
            <span className="text-orange-500">•</span>
            <span>RAM: Minimal 256 MB</span>
          </div>
          <div className="flex items-start gap-2">
            <span className="text-orange-500">•</span>
            <span>GTA San Andreas versi 1.0 (US/EU)</span>
          </div>
          <div className="flex items-start gap-2">
            <span className="text-orange-500">•</span>
            <span>Koneksi Internet yang stabil</span>
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-r from-blue-500/20 to-purple-500/20 backdrop-blur-sm rounded-xl border border-blue-500/30 p-6">
        <h3 className="text-lg font-bold text-white mb-2">💡 Tips</h3>
        <ul className="space-y-2 text-sm text-gray-300">
          <li className="flex items-start gap-2">
            <span className="text-blue-400">→</span>
            <span>
              Gunakan nama yang unik dan mudah diingat saat membuat karakter
            </span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-blue-400">→</span>
            <span>Baca rules server sebelum bermain</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-blue-400">→</span>
            <span>
              Hormati pemain lain dan ikuti aturan roleplay jika bermain di
              server RP
            </span>
          </li>
        </ul>
      </div>
    </div>
  );
}
