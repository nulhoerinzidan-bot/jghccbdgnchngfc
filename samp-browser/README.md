# SA-MP Server Browser

Web aplikasi modern untuk browsing dan connect ke server GTA San Andreas Multiplayer (SA-MP).

## Fitur

- 🎮 **Server Browser** - Lihat daftar server SA-MP yang tersedia
- 🔍 **Pencarian** - Cari server berdasarkan nama atau IP address
- 🎯 **Filter Mode** - Filter server berdasarkan mode game (Roleplay, Freeroam, Stunt, dll)
- 📊 **Detail Server** - Lihat informasi lengkap server (players, ping, mode, dll)
- 📋 **Copy Address** - Copy alamat server dengan satu klik
- 📱 **Responsive Design** - Tampilan optimal di semua perangkat
- 🎨 **UI Modern** - Interface yang indah dengan gradient dan animasi

## Cara Menggunakan

### Development

1. Install dependencies:
```bash
npm install
```

2. Jalankan development server:
```bash
npm run dev
```

3. Buka browser dan akses `http://localhost:3000`

### Production

Build aplikasi:
```bash
npm run build
```

Jalankan production server:
```bash
npm start
```

## Cara Connect ke Server SA-MP

1. Pilih server dari daftar
2. Copy alamat server (IP:Port)
3. Buka GTA San Andreas
4. Jalankan SA-MP client
5. Klik "Add Server"
6. Paste alamat server
7. Klik "Connect" dan mainkan!

## Teknologi

- **Next.js 16** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **React Hooks** - State management

## Mode Game yang Tersedia

- Roleplay
- Freeroam
- Stunt
- Deathmatch
- Racing
- Cops and Robbers (CnR)
- Drift
- Zombie Survival

## Catatan

Aplikasi ini menggunakan data server mock untuk demonstrasi. Untuk implementasi production, Anda perlu:
- Integrasi dengan SA-MP query API untuk data server real-time
- Backend untuk fetch data server
- Database untuk menyimpan server favorites

## License

MIT
