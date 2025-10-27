"use client";

import { useState } from "react";

interface Server {
  id: number;
  name: string;
  ip: string;
  port: string;
  players: string;
  maxPlayers: string;
  mode: string;
  language: string;
  ping: number;
}

const mockServers: Server[] = [
  {
    id: 1,
    name: "Indonesia Roleplay Server #1",
    ip: "103.123.45.67",
    port: "7777",
    players: "487",
    maxPlayers: "500",
    mode: "Roleplay",
    language: "Indonesian",
    ping: 25,
  },
  {
    id: 2,
    name: "Freeroam Indonesia - Fun Server",
    ip: "103.123.45.68",
    port: "7778",
    players: "234",
    maxPlayers: "300",
    mode: "Freeroam",
    language: "Indonesian",
    ping: 32,
  },
  {
    id: 3,
    name: "Jakarta Deathmatch Arena",
    ip: "103.123.45.69",
    port: "7779",
    players: "156",
    maxPlayers: "200",
    mode: "Deathmatch",
    language: "Indonesian",
    ping: 18,
  },
  {
    id: 4,
    name: "Bandung Stunt Paradise",
    ip: "103.123.45.70",
    port: "7780",
    players: "89",
    maxPlayers: "100",
    mode: "Stunt",
    language: "Indonesian",
    ping: 28,
  },
  {
    id: 5,
    name: "Surabaya Racing Championship",
    ip: "103.123.45.71",
    port: "7781",
    players: "67",
    maxPlayers: "100",
    mode: "Racing",
    language: "Indonesian",
    ping: 35,
  },
  {
    id: 6,
    name: "Bali Roleplay Community",
    ip: "103.123.45.72",
    port: "7782",
    players: "312",
    maxPlayers: "400",
    mode: "Roleplay",
    language: "Indonesian",
    ping: 42,
  },
];

interface ServerBrowserProps {
  onSelectServer: (server: {
    name: string;
    ip: string;
    port: string;
    players: string;
    mode: string;
  }) => void;
}

export default function ServerBrowser({ onSelectServer }: ServerBrowserProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterMode, setFilterMode] = useState("All");

  const filteredServers = mockServers.filter((server) => {
    const matchesSearch =
      server.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      server.ip.includes(searchTerm);
    const matchesMode = filterMode === "All" || server.mode === filterMode;
    return matchesSearch && matchesMode;
  });

  const modes = ["All", "Roleplay", "Freeroam", "Deathmatch", "Stunt", "Racing"];

  return (
    <div className="bg-black/30 backdrop-blur-sm rounded-xl border border-white/10 overflow-hidden">
      <div className="p-6 border-b border-white/10">
        <h2 className="text-2xl font-bold text-white mb-4">
          Server Browser
        </h2>
        
        <div className="space-y-4">
          <input
            type="text"
            placeholder="Cari server berdasarkan nama atau IP..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
          />
          
          <div className="flex flex-wrap gap-2">
            {modes.map((mode) => (
              <button
                key={mode}
                onClick={() => setFilterMode(mode)}
                className={`px-4 py-2 rounded-lg font-medium transition-all ${
                  filterMode === mode
                    ? "bg-orange-500 text-white"
                    : "bg-white/5 text-gray-300 hover:bg-white/10"
                }`}
              >
                {mode}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-white/5 border-b border-white/10">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-300 uppercase tracking-wider">
                Server Name
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-300 uppercase tracking-wider">
                Players
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-300 uppercase tracking-wider">
                Mode
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-300 uppercase tracking-wider">
                Ping
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-300 uppercase tracking-wider">
                Action
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/10">
            {filteredServers.map((server) => (
              <tr
                key={server.id}
                className="hover:bg-white/5 transition-colors"
              >
                <td className="px-6 py-4">
                  <div>
                    <div className="font-medium text-white">{server.name}</div>
                    <div className="text-sm text-gray-400">
                      {server.ip}:{server.port}
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <div className="h-2 w-2 rounded-full bg-green-500"></div>
                    <span className="text-white font-medium">
                      {server.players}/{server.maxPlayers}
                    </span>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className="px-3 py-1 rounded-full text-xs font-medium bg-orange-500/20 text-orange-300 border border-orange-500/30">
                    {server.mode}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <span
                    className={`font-medium ${
                      server.ping < 30
                        ? "text-green-400"
                        : server.ping < 50
                        ? "text-yellow-400"
                        : "text-red-400"
                    }`}
                  >
                    {server.ping}ms
                  </span>
                </td>
                <td className="px-6 py-4">
                  <button
                    onClick={() =>
                      onSelectServer({
                        name: server.name,
                        ip: server.ip,
                        port: server.port,
                        players: `${server.players}/${server.maxPlayers}`,
                        mode: server.mode,
                      })
                    }
                    className="px-4 py-2 bg-gradient-to-r from-orange-500 to-red-600 text-white rounded-lg font-medium hover:from-orange-600 hover:to-red-700 transition-all transform hover:scale-105"
                  >
                    Join
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {filteredServers.length === 0 && (
        <div className="p-12 text-center">
          <div className="text-4xl mb-4">🔍</div>
          <p className="text-gray-400">
            Tidak ada server yang ditemukan dengan kriteria pencarian Anda.
          </p>
        </div>
      )}
    </div>
  );
}
