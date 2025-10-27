'use client';

import { useState, useMemo } from 'react';

interface Server {
  id: number;
  name: string;
  ip: string;
  port: number;
  players: number;
  maxPlayers: number;
  mode: string;
  language: string;
  ping: number;
}

const mockServers: Server[] = [
  {
    id: 1,
    name: 'Indonesia Roleplay Server',
    ip: '103.123.45.67',
    port: 7777,
    players: 245,
    maxPlayers: 500,
    mode: 'Roleplay',
    language: 'Indonesian',
    ping: 25
  },
  {
    id: 2,
    name: 'Jakarta Freeroam Paradise',
    ip: '103.123.45.68',
    port: 7777,
    players: 189,
    maxPlayers: 300,
    mode: 'Freeroam',
    language: 'Indonesian',
    ping: 30
  },
  {
    id: 3,
    name: 'Bandung Stunt Server',
    ip: '103.123.45.69',
    port: 7777,
    players: 156,
    maxPlayers: 200,
    mode: 'Stunt',
    language: 'Indonesian',
    ping: 28
  },
  {
    id: 4,
    name: 'Surabaya DM Arena',
    ip: '103.123.45.70',
    port: 7777,
    players: 98,
    maxPlayers: 150,
    mode: 'Deathmatch',
    language: 'Indonesian',
    ping: 35
  },
  {
    id: 5,
    name: 'Indo Racing Championship',
    ip: '103.123.45.71',
    port: 7777,
    players: 67,
    maxPlayers: 100,
    mode: 'Racing',
    language: 'Indonesian',
    ping: 32
  },
  {
    id: 6,
    name: 'Nusantara Cops and Robbers',
    ip: '103.123.45.72',
    port: 7777,
    players: 134,
    maxPlayers: 250,
    mode: 'CnR',
    language: 'Indonesian',
    ping: 27
  },
  {
    id: 7,
    name: 'Bali Drift Server',
    ip: '103.123.45.73',
    port: 7777,
    players: 45,
    maxPlayers: 80,
    mode: 'Drift',
    language: 'Indonesian',
    ping: 40
  },
  {
    id: 8,
    name: 'Medan Zombie Survival',
    ip: '103.123.45.74',
    port: 7777,
    players: 78,
    maxPlayers: 120,
    mode: 'Zombie',
    language: 'Indonesian',
    ping: 38
  }
];

export default function Home() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedMode, setSelectedMode] = useState('All');
  const [selectedServer, setSelectedServer] = useState<Server | null>(null);
  const [copiedId, setCopiedId] = useState<number | null>(null);

  const modes = ['All', 'Roleplay', 'Freeroam', 'Stunt', 'Deathmatch', 'Racing', 'CnR', 'Drift', 'Zombie'];

  const filteredServers = useMemo(() => {
    return mockServers.filter(server => {
      const matchesSearch = server.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          server.ip.includes(searchQuery);
      const matchesMode = selectedMode === 'All' || server.mode === selectedMode;
      return matchesSearch && matchesMode;
    });
  }, [searchQuery, selectedMode]);

  const copyToClipboard = (text: string, serverId: number) => {
    navigator.clipboard.writeText(text);
    setCopiedId(serverId);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-500 via-purple-600 to-blue-600 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 drop-shadow-lg">
            SA-MP Server Browser
          </h1>
          <p className="text-lg md:text-xl text-white/90 drop-shadow">
            Find and connect to GTA San Andreas Multiplayer servers
          </p>
        </div>

        {/* Search and Filter */}
        <div className="bg-white/95 backdrop-blur rounded-2xl shadow-2xl p-6 mb-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <input
                type="text"
                placeholder="Search servers by name or IP..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-purple-500 focus:outline-none transition-colors"
              />
            </div>
            <div className="md:w-48">
              <select
                value={selectedMode}
                onChange={(e) => setSelectedMode(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-purple-500 focus:outline-none transition-colors bg-white"
              >
                {modes.map(mode => (
                  <option key={mode} value={mode}>{mode}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Server List */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Left Column - Server List */}
          <div className="space-y-4">
            <div className="bg-white/95 backdrop-blur rounded-2xl shadow-2xl p-4">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">
                Servers ({filteredServers.length})
              </h2>
              <div className="space-y-3 max-h-[600px] overflow-y-auto pr-2">
                {filteredServers.map(server => (
                  <div
                    key={server.id}
                    onClick={() => setSelectedServer(server)}
                    className={`p-4 rounded-xl cursor-pointer transition-all hover:scale-[1.02] ${
                      selectedServer?.id === server.id
                        ? 'bg-gradient-to-r from-purple-500 to-blue-500 text-white shadow-lg'
                        : 'bg-gray-50 hover:bg-gray-100'
                    }`}
                  >
                    <div className="flex justify-between items-start mb-2">
                      <h3 className={`font-bold text-lg ${
                        selectedServer?.id === server.id ? 'text-white' : 'text-gray-800'
                      }`}>
                        {server.name}
                      </h3>
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        selectedServer?.id === server.id
                          ? 'bg-white/20 text-white'
                          : 'bg-purple-100 text-purple-700'
                      }`}>
                        {server.mode}
                      </span>
                    </div>
                    <div className={`flex items-center gap-4 text-sm ${
                      selectedServer?.id === server.id ? 'text-white/90' : 'text-gray-600'
                    }`}>
                      <span className="flex items-center gap-1">
                        <span className="font-semibold">👥</span>
                        {server.players}/{server.maxPlayers}
                      </span>
                      <span className="flex items-center gap-1">
                        <span className="font-semibold">📡</span>
                        {server.ping}ms
                      </span>
                      <span className="flex items-center gap-1">
                        <span className="font-semibold">🌐</span>
                        {server.language}
                      </span>
                    </div>
                  </div>
                ))}
                {filteredServers.length === 0 && (
                  <div className="text-center py-12 text-gray-500">
                    <p className="text-lg">No servers found</p>
                    <p className="text-sm">Try adjusting your search or filter</p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right Column - Server Details */}
          <div className="space-y-4">
            <div className="bg-white/95 backdrop-blur rounded-2xl shadow-2xl p-6 sticky top-4">
              {selectedServer ? (
                <div>
                  <h2 className="text-2xl font-bold text-gray-800 mb-6">Server Details</h2>
                  
                  <div className="space-y-4">
                    <div className="bg-gradient-to-r from-purple-500 to-blue-500 text-white p-6 rounded-xl">
                      <h3 className="text-2xl font-bold mb-2">{selectedServer.name}</h3>
                      <div className="flex items-center gap-2 text-white/90">
                        <span className="px-3 py-1 bg-white/20 rounded-full text-sm font-semibold">
                          {selectedServer.mode}
                        </span>
                        <span className="px-3 py-1 bg-white/20 rounded-full text-sm font-semibold">
                          {selectedServer.language}
                        </span>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="bg-gray-50 p-4 rounded-xl">
                        <p className="text-gray-600 text-sm mb-1">Players Online</p>
                        <p className="text-2xl font-bold text-gray-800">
                          {selectedServer.players}/{selectedServer.maxPlayers}
                        </p>
                      </div>
                      <div className="bg-gray-50 p-4 rounded-xl">
                        <p className="text-gray-600 text-sm mb-1">Ping</p>
                        <p className="text-2xl font-bold text-gray-800">{selectedServer.ping}ms</p>
                      </div>
                    </div>

                    <div className="bg-gray-50 p-4 rounded-xl">
                      <p className="text-gray-600 text-sm mb-2">Server Address</p>
                      <div className="flex items-center gap-2">
                        <code className="flex-1 bg-white px-4 py-2 rounded-lg text-gray-800 font-mono text-sm">
                          {selectedServer.ip}:{selectedServer.port}
                        </code>
                        <button
                          onClick={() => copyToClipboard(`${selectedServer.ip}:${selectedServer.port}`, selectedServer.id)}
                          className="px-4 py-2 bg-purple-500 hover:bg-purple-600 text-white rounded-lg transition-colors font-semibold"
                        >
                          {copiedId === selectedServer.id ? '✓ Copied' : 'Copy'}
                        </button>
                      </div>
                    </div>

                    <div className="bg-gradient-to-r from-green-500 to-emerald-500 p-6 rounded-xl text-white">
                      <h4 className="font-bold text-lg mb-3">How to Connect:</h4>
                      <ol className="space-y-2 text-sm">
                        <li className="flex gap-2">
                          <span className="font-bold">1.</span>
                          <span>Launch GTA San Andreas</span>
                        </li>
                        <li className="flex gap-2">
                          <span className="font-bold">2.</span>
                          <span>Open SA-MP client</span>
                        </li>
                        <li className="flex gap-2">
                          <span className="font-bold">3.</span>
                          <span>Click &quot;Add Server&quot;</span>
                        </li>
                        <li className="flex gap-2">
                          <span className="font-bold">4.</span>
                          <span>Paste the server address</span>
                        </li>
                        <li className="flex gap-2">
                          <span className="font-bold">5.</span>
                          <span>Click &quot;Connect&quot; and enjoy!</span>
                        </li>
                      </ol>
                    </div>

                    <button
                      onClick={() => copyToClipboard(`${selectedServer.ip}:${selectedServer.port}`, selectedServer.id)}
                      className="w-full py-4 bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 text-white rounded-xl font-bold text-lg transition-all hover:scale-[1.02] shadow-lg"
                    >
                      {copiedId === selectedServer.id ? '✓ Address Copied!' : 'Copy Server Address'}
                    </button>
                  </div>
                </div>
              ) : (
                <div className="text-center py-12">
                  <div className="text-6xl mb-4">🎮</div>
                  <h3 className="text-xl font-bold text-gray-800 mb-2">Select a Server</h3>
                  <p className="text-gray-600">
                    Click on any server from the list to view details and connection information
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-8 text-center text-white/80 text-sm">
          <p>SA-MP Server Browser - Find the best GTA San Andreas Multiplayer servers</p>
        </div>
      </div>
    </div>
  );
}
