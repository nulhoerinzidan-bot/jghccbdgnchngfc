// proxy_serius.pac
// Siap pakai: simpan sebagai proxy.pac dan upload ke hosting publik.
// Catatan penting: Ini menggunakan proxy publik gratis (SOCKS5). Gratis sering berganti/putus.
// Ganti atau tambahkan IP:PORT jika kamu menemukan proxy yang lebih stabil/cepat.

function FindProxyForURL(url, host) {
    // Lewatkan host lokal / private
    if (isPlainHostName(host) ||
        dnsDomainIs(host, ".local") ||
        shExpMatch(host, "*.lan") ||
        shExpMatch(host, "192.168.*") ||
        shExpMatch(host, "10.*") ||
        shExpMatch(host, "127.*")) {
        return "DIRECT";
    }

    // Lewati beberapa layanan sensitive (tambah jika perlu)
    // Jangan lewatkan perbankan / situs sensitif melalui proxy gratis
    var sensitive = [
        "bank", "bca", "mandiri", "ovo", "gopay", "midtrans", "pay", "payment"
    ];
    for (var i = 0; i < sensitive.length; i++) {
        if (shExpMatch(host, "*" + sensitive[i] + "*")) {
            return "DIRECT";
        }
    }

    // Daftar proxy SOCKS5 (utama -> cadangan -> fallback DIRECT)
    // -- GANTI IP:PORT jika kamu punya opsi lebih baik setelah testing
    return "SOCKS5 47.236.164.244:1080; SOCKS5 8.219.178.111:1080; SOCKS5 223.25.109.146:8199; DIRECT";
}
