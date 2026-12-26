import type { FeaturedWorkItem, GallerySiteItem } from '../../data/junaPortfolio';

/**
 * High-craft miniature UI screens rendered cleanly inside:
 * 1. Featured Work macOS Browser Mockup (Desktop)
 * 2. Featured Work Overlapping iPhone Mockup (Mobile)
 * 3. More Sites 3-Column Parallax Gallery Wall Cards
 */

export function DesktopWorkPreview({
  work,
  scrollOffset = 0,
}: {
  work: FeaturedWorkItem;
  scrollOffset?: number;
}) {
  const shiftY = Math.max(-90, Math.min(0, -scrollOffset * 90));

  if (work.id === 'xentra') {
    return (
      <div
        className="h-full w-full overflow-hidden p-5 sm:p-7"
        style={{ background: '#fff7fa', color: '#2b0d1d' }}
      >
        <div
          className="transition-transform duration-300 ease-out"
          style={{ transform: `translateY(${shiftY}px)` }}
        >
          {/* Mini top bar */}
          <div className="flex items-center justify-between border-b border-[#9d2b5b]/15 pb-3.5">
            <div className="flex items-center gap-2">
              <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#9d2b5b] text-[10px] font-bold text-white">
                X
              </span>
              <span className="text-xs font-semibold tracking-tight">CV Xentra Warehouse</span>
            </div>
            <div className="flex items-center gap-2 text-[10px] text-[#7a455d]">
              <span className="rounded-full bg-[#fce7f0] px-2.5 py-0.5 font-medium text-[#9d2b5b]">
                Export Excel / PDF
              </span>
              <span className="rounded-full bg-[#9d2b5b] px-2.5 py-0.5 font-medium text-white">
                + Stock In / Out
              </span>
            </div>
          </div>

          {/* KPI Stat Cards */}
          <div className="mt-4 grid grid-cols-3 gap-3">
            {[
              { label: 'Total SKU Gudang', val: '1,248', badge: '+4.2%', tone: '#9d2b5b' },
              { label: 'Low-Stock Alerts', val: '12 Item', badge: 'Perlu Restok', tone: '#d9534f' },
              { label: 'Transaksi Bulan Ini', val: '384', badge: 'Auto-Logged', tone: '#2d7a5e' },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl border border-[#9d2b5b]/12 bg-white p-3.5 shadow-sm"
              >
                <p className="text-[10px] text-[#7a455d]">{stat.label}</p>
                <p className="mt-1 font-mono text-lg font-medium text-[#2b0d1d]">{stat.val}</p>
                <span
                  className="mt-1 inline-block rounded-full px-2 py-0.5 text-[9px] font-semibold text-white"
                  style={{ background: stat.tone }}
                >
                  {stat.badge}
                </span>
              </div>
            ))}
          </div>

          {/* Monthly Trend + Table */}
          <div className="mt-4 grid grid-cols-12 gap-3">
            <div className="col-span-7 rounded-xl border border-[#9d2b5b]/12 bg-white p-4">
              <div className="flex items-center justify-between text-[10px] font-semibold text-[#7a455d]">
                <span>Tren Stok Bulanan · Owner View</span>
                <span className="text-[#9d2b5b]">Sep – Nov 2026</span>
              </div>
              <div className="mt-4 flex h-28 items-end gap-2">
                {[42, 68, 54, 82, 74, 92, 65, 88].map((h, i) => (
                  <div key={i} className="flex flex-1 flex-col items-center gap-1">
                    <div
                      className="w-full rounded-t-md"
                      style={{
                        height: `${h}%`,
                        background:
                          i === 5
                            ? 'linear-gradient(180deg, #c64b84, #9d2b5b)'
                            : 'rgba(157, 43, 91, 0.22)',
                      }}
                    />
                  </div>
                ))}
              </div>
            </div>

            <div className="col-span-5 rounded-xl border border-[#9d2b5b]/12 bg-white p-4">
              <p className="text-[10px] font-semibold text-[#7a455d]">Alert Stok Menipis</p>
              <div className="mt-2.5 space-y-2 text-[10px]">
                {[
                  { item: 'Dryer Belt 42mm', qty: '3 pcs', status: 'Kritis', c: '#d9534f' },
                  { item: 'Valve Solenoid', qty: '7 pcs', status: 'Rendah', c: '#e08e26' },
                  { item: 'Bearing Drum 6205', qty: '28 pcs', status: 'Aman', c: '#2d7a5e' },
                ].map((row) => (
                  <div
                    key={row.item}
                    className="flex items-center justify-between rounded-lg bg-[#fff5f9] px-2.5 py-1.5"
                  >
                    <span className="font-medium text-[#2b0d1d]">{row.item}</span>
                    <span className="font-semibold" style={{ color: row.c }}>
                      {row.qty}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Master Data Strip */}
          <div className="mt-4 rounded-xl border border-[#9d2b5b]/12 bg-white p-3.5">
            <div className="flex items-center justify-between text-[10px] font-semibold text-[#7a455d]">
              <span>Master Data Barang · Search &amp; CSV Sync</span>
              <span>Audit Log Aktif</span>
            </div>
            <div className="mt-2.5 grid grid-cols-4 gap-2 text-[9.5px] text-[#5c2c42]">
              <span className="rounded bg-[#fceaf2] px-2 py-1">SKU-104 · Heater Coil</span>
              <span className="rounded bg-[#fceaf2] px-2 py-1">Kategori: Sparepart</span>
              <span className="rounded bg-[#fceaf2] px-2 py-1">Stock-In: +15</span>
              <span className="rounded bg-[#e6f5ee] px-2 py-1 text-[#21694f]">Tersinkron PDF</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (work.id === 'alquran-akbar') {
    return (
      <div
        className="h-full w-full overflow-hidden"
        style={{ background: '#172823', color: '#f7f2e8' }}
      >
        <div
          className="transition-transform duration-300 ease-out"
          style={{ transform: `translateY(${shiftY}px)` }}
        >
          {/* Warm cream editorial top bar */}
          <div className="flex items-center justify-between bg-[#f4ede2] px-6 py-3 text-[10px] font-medium tracking-wider text-[#263832]">
            <span>MUSEUM AL-QUR’AN AKBAR · PALEMBANG</span>
            <div className="flex items-center gap-4">
              <span>INFORMASI</span>
              <span>PETA LOKASI</span>
              <span className="rounded bg-[#1f3b33] px-2.5 py-1 text-[#f4ede2]">PESAN TIKET</span>
            </div>
          </div>

          {/* Editorial Hero Split */}
          <div className="grid grid-cols-12 gap-5 p-6">
            <div className="col-span-7 flex flex-col justify-center">
              <span className="text-[10px] uppercase tracking-[0.22em] text-[#e0b46a]">
                Wisata Religi · Bayt Al-Qur’an Al-Akbar
              </span>
              <h4 className="mt-2 font-mono text-2xl font-light leading-tight text-[#fff9ef] sm:text-3xl">
                Ukiran Al-Qur’an 30 Juz terbesar di dunia.
              </h4>
              <p className="mt-2.5 text-xs leading-relaxed text-[#cfd9d4]">
                Informasi kunjungan resmi, peta lokasi terpadu, pemilihan tanggal, serta pembayaran
                tiket online QRIS tanpa antre.
              </p>
              <div className="mt-4 flex gap-2.5 text-[10.5px]">
                <span className="rounded-md bg-[#e0b46a] px-3.5 py-1.5 font-semibold text-[#172823]">
                  Pesan Tiket QRIS
                </span>
                <span className="rounded-md border border-[#e0b46a]/40 px-3.5 py-1.5 text-[#f4ede2]">
                  DOI MDP 2026
                </span>
              </div>
            </div>

            <div className="col-span-5 rounded-xl border border-[#e0b46a]/30 bg-[#223932] p-4">
              <p className="text-[10px] uppercase tracking-widest text-[#e0b46a]">
                Pilih Jadwal Kunjungan
              </p>
              <div className="mt-3 space-y-2 text-[11px]">
                <div className="flex justify-between rounded-lg bg-[#172823] px-3 py-2">
                  <span>Dewasa (Umum)</span>
                  <span className="font-semibold text-[#e0b46a]">Rp 20.000</span>
                </div>
                <div className="flex justify-between rounded-lg bg-[#172823] px-3 py-2">
                  <span>Pelajar / Anak</span>
                  <span className="font-semibold text-[#e0b46a]">Rp 15.000</span>
                </div>
                <div className="flex justify-between rounded-lg bg-[#172823] px-3 py-2">
                  <span>Metode Bayar</span>
                  <span className="font-semibold text-[#8fe0b5]">QRIS Instant</span>
                </div>
              </div>
            </div>
          </div>

          <div className="mx-6 rounded-xl border border-white/10 bg-[#213630] px-4 py-3 text-[10px] text-[#d5dfd9]">
            Terbit di MDP Student Conference Vol. 5(2) · Salsabilah, N. et al. (2026) ·
            doi.org/10.35957/mdp-sc.v5i2.14942
          </div>
        </div>
      </div>
    );
  }

  if (work.id === 'nusaleka') {
    return (
      <div
        className="h-full w-full overflow-hidden p-6"
        style={{ background: '#fcf4ea', color: '#2e1d16' }}
      >
        <div
          className="transition-transform duration-300 ease-out"
          style={{ transform: `translateY(${shiftY}px)` }}
        >
          <div className="flex items-center justify-between border-b border-[#b8503c]/15 pb-3">
            <span className="font-mono text-sm font-semibold tracking-tight text-[#b8503c]">
              NUSALEKA
            </span>
            <div className="flex gap-2 text-[10px] text-[#7a5447]">
              <span className="rounded-full bg-[#b8503c] px-2.5 py-0.5 text-white">Semua Daerah</span>
              <span className="rounded-full bg-white px-2.5 py-0.5">Sumatera</span>
              <span className="rounded-full bg-white px-2.5 py-0.5">Jawa</span>
              <span className="rounded-full bg-white px-2.5 py-0.5">Favorit</span>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-12 gap-4">
            <div className="col-span-7 rounded-2xl bg-gradient-to-br from-[#b8503c] to-[#7c2b22] p-5 text-[#fff7f0]">
              <span className="text-[10px] uppercase tracking-widest text-[#ffd4c4]">
                Cerita Pilihan · Sumatera Barat
              </span>
              <h4 className="mt-2 font-mono text-2xl font-light">Malin Kundang</h4>
              <p className="mt-2 text-xs leading-relaxed text-[#ffe9df]">
                Kisah legenda Nusantara tentang bakti seorang anak perantau dari pesisir Padang,
                dirancang dengan tipografi bacaan panjang yang nyaman.
              </p>
              <span className="mt-4 inline-block rounded-full bg-white px-3.5 py-1 text-[10px] font-semibold text-[#7c2b22]">
                Baca Cerita · 8 Menit
              </span>
            </div>

            <div className="col-span-5 space-y-2.5">
              {[
                { t: 'Danau Toba', r: 'Sumatera Utara' },
                { t: 'Timun Mas', r: 'Jawa Tengah' },
                { t: 'Si Pahit Lidah', r: 'Sumatera Selatan' },
              ].map((story) => (
                <div
                  key={story.t}
                  className="rounded-xl border border-[#b8503c]/15 bg-white px-3.5 py-2.5"
                >
                  <p className="text-xs font-semibold text-[#2e1d16]">{story.t}</p>
                  <p className="text-[10px] text-[#8a6052]">{story.r}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-4 grid grid-cols-4 gap-2 text-center text-[10px]">
            {['Sign In / Register', 'Home Discovery', 'Filter Wilayah', 'Favorit Tersimpan'].map(
              (screen) => (
                <div key={screen} className="rounded-lg bg-white px-2 py-2 font-medium text-[#7c2b22]">
                  {screen}
                </div>
              )
            )}
          </div>
        </div>
      </div>
    );
  }

  // Sendrata UMDP
  return (
    <div
      className="h-full w-full overflow-hidden p-6"
      style={{
        background: 'linear-gradient(145deg, #3c122a 0%, #6d204b 60%, #9b3569 100%)',
        color: '#fff6fa',
      }}
    >
      <div
        className="transition-transform duration-300 ease-out"
        style={{ transform: `translateY(${shiftY}px)` }}
      >
        <div className="flex items-center justify-between border-b border-white/15 pb-3 text-[10px] tracking-widest uppercase">
          <span>UKM SENDRATA · UMDP</span>
          <span>CREATIVE LEAD · 2025–2026</span>
        </div>
        <div className="mt-6">
          <p className="text-[11px] uppercase tracking-[0.2em] text-[#ffc4df]">
            Visual Identity &amp; Campus Showcase
          </p>
          <h4 className="mt-2 font-mono text-3xl font-light leading-tight">
            Seni, Tari, Drama &amp; Arahan Kreatif Kampus.
          </h4>
          <div className="mt-5 grid grid-cols-3 gap-3 text-xs">
            {[
              { k: 'Arahan Visual', v: 'Poster & Stage Kit' },
              { k: 'Kolaborasi', v: 'Tim Lintas Divisi' },
              { k: 'Tools', v: 'Figma & Canva' },
            ].map((item) => (
              <div key={item.k} className="rounded-xl bg-white/10 p-3.5 backdrop-blur-sm">
                <p className="text-[10px] text-[#ffd1e6]">{item.k}</p>
                <p className="mt-1 font-medium text-white">{item.v}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function MobileWorkPreview({ work }: { work: FeaturedWorkItem }) {
  if (work.id === 'xentra') {
    return (
      <div className="flex h-full flex-col justify-between bg-[#fff7fa] p-3.5 text-[#2b0d1d]">
        <div>
          <div className="flex items-center justify-between text-[9px] font-semibold text-[#9d2b5b]">
            <span>XENTRA</span>
            <span>OWNER</span>
          </div>
          <div className="mt-2.5 rounded-xl bg-[#9d2b5b] p-3 text-white">
            <p className="text-[8.5px] opacity-80">Stok Aktif Gudang</p>
            <p className="mt-0.5 font-mono text-lg font-medium">1,248 SKU</p>
            <p className="mt-1 text-[8px] text-[#ffd4e7]">12 item perlu restok segera</p>
          </div>
          <div className="mt-3 space-y-1.5 text-[9px]">
            {[
              ['Stock-In Hari Ini', '+42'],
              ['Stock-Out Hari Ini', '-19'],
              ['Laporan PDF', 'Siap'],
            ].map(([k, v]) => (
              <div key={k} className="flex justify-between rounded-lg bg-white px-2.5 py-2 shadow-sm">
                <span className="text-[#6d3b52]">{k}</span>
                <span className="font-semibold text-[#9d2b5b]">{v}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-lg bg-[#fce7f0] py-1.5 text-center text-[8.5px] font-semibold text-[#9d2b5b]">
          Audit Log Tersinkron
        </div>
      </div>
    );
  }

  if (work.id === 'alquran-akbar') {
    return (
      <div className="flex h-full flex-col justify-between bg-[#f4ede2] p-3.5 text-[#1b2e28]">
        <div>
          <p className="text-center text-[8.5px] font-semibold uppercase tracking-widest text-[#2a5447]">
            Tiket QRIS · Palembang
          </p>
          <div className="mt-2.5 rounded-xl bg-[#1b2e28] p-3 text-center text-[#f7f2e8]">
            <p className="text-[8px] text-[#e0b46a]">Museum Al-Qur’an Akbar</p>
            <p className="mt-1 font-mono text-sm">Rp 40.000</p>
            {/* Clean stylized QRIS grid */}
            <div className="mx-auto mt-2.5 grid h-16 w-16 grid-cols-5 gap-0.5 rounded-md bg-white p-1.5">
              {[1, 1, 0, 1, 1, 1, 0, 1, 0, 1, 0, 1, 1, 1, 0, 1, 0, 0, 1, 1, 1, 1, 0, 1, 0].map(
                (bit, idx) => (
                  <span
                    key={idx}
                    className={bit ? 'rounded-[1px] bg-[#1b2e28]' : 'bg-transparent'}
                  />
                )
              )}
            </div>
            <p className="mt-2 text-[8px] text-[#9de3be]">Scan QRIS untuk Konfirmasi</p>
          </div>
        </div>
        <div className="rounded-lg bg-[#1b2e28] py-1.5 text-center text-[8.5px] font-medium text-[#f4ede2]">
          Booking Confirmed ✓
        </div>
      </div>
    );
  }

  if (work.id === 'nusaleka') {
    return (
      <div className="flex h-full flex-col justify-between bg-[#fcf4ea] p-3.5 text-[#2e1d16]">
        <div>
          <div className="flex items-center justify-between text-[8.5px] font-semibold text-[#b8503c]">
            <span>← Katalog</span>
            <span>♥ Favorit</span>
          </div>
          <div className="mt-2.5 rounded-xl bg-gradient-to-br from-[#b8503c] to-[#7c2b22] p-3 text-white">
            <p className="text-[7.5px] uppercase tracking-wider text-[#ffd5c6]">Sumatera Barat</p>
            <p className="mt-0.5 font-mono text-sm">Malin Kundang</p>
          </div>
          <p className="mt-2.5 text-[8.5px] leading-relaxed text-[#5c3e33]">
            Di sebuah desa pesisir pantai Air Manis, hiduplah seorang ibu bersama anaknya Malin
            Kundang yang kelak merantau jauh menyeberangi lautan...
          </p>
        </div>
        <div className="flex justify-between border-t border-[#b8503c]/15 pt-2 text-[8px] font-medium text-[#b8503c]">
          <span>8 Layar UI</span>
          <span>Filter Daerah</span>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-full flex-col justify-between bg-[#381026] p-3.5 text-[#fff6fa]">
      <div>
        <p className="text-[8.5px] uppercase tracking-widest text-[#ffb8d7]">UKM Sendrata</p>
        <p className="mt-2 font-mono text-base font-light leading-tight">
          Creative Lead UMDP
        </p>
        <div className="mt-3 space-y-1.5 text-[8.5px]">
          <div className="rounded-lg bg-white/10 px-2.5 py-2">Visual Campaign 2025</div>
          <div className="rounded-lg bg-white/10 px-2.5 py-2">Stage &amp; Poster System</div>
          <div className="rounded-lg bg-white/10 px-2.5 py-2">Team Coordination</div>
        </div>
      </div>
      <div className="rounded-lg bg-[#ffb8d7] py-1.5 text-center text-[8.5px] font-semibold text-[#381026]">
        UMDP Palembang
      </div>
    </div>
  );
}

export function GalleryCardSurface({ site }: { site: GallerySiteItem }) {
  const [bg, accent, ink] = site.palette;

  return (
    <div
      className="relative flex h-full w-full flex-col justify-between overflow-hidden p-5 sm:p-6"
      style={{
        background: `linear-gradient(145deg, ${bg} 0%, ${bg}e8 60%, ${accent}40 100%)`,
        color: ink,
      }}
    >
      {/* Top tiny browser/site metadata strip */}
      <div className="flex items-center justify-between text-[10px] opacity-75">
        <span className="font-mono tracking-tight">{site.url}</span>
        <span>{site.year}</span>
      </div>

      {/* Center visual centerpiece styled like Juna's diverse site gallery */}
      <div className="my-auto py-3">
        <span
          className="inline-block rounded-full px-2.5 py-0.5 text-[9.5px] font-semibold"
          style={{ background: accent, color: bg === '#fff6fa' || bg === '#f9efe5' || bg === '#f6e7ef' || bg === '#fef3f7' ? '#ffffff' : bg }}
        >
          {site.role}
        </span>
        <h4 className="jk-mono mt-2.5 text-2xl sm:text-3xl" style={{ color: ink }}>
          {site.headline}
        </h4>
        <p className="mt-1 text-xs opacity-75">{site.subline}</p>
      </div>

      {/* Bottom mini UI bar accent */}
      <div className="flex items-center justify-between border-t pt-2.5 text-[10px]" style={{ borderColor: `${ink}22` }}>
        <span className="font-medium">{site.title}</span>
        <span className="opacity-70">Case study →</span>
      </div>
    </div>
  );
}
