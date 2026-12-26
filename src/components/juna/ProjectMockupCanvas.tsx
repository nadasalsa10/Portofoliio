import type { Lang } from '../../data/junaI18n';
import type { FeaturedWorkItem, GallerySiteItem } from '../../data/junaPortfolio';

/**
 * Clean, bilingual (EN/ID) miniature UI previews rendered inside:
 * 1. Featured Work macOS Browser Mockup (DesktopWorkPreview)
 * 2. Featured Work Overlapping iPhone Mockup (MobileWorkPreview)
 * 3. More Works Zoom-Out 3x3 Wall (GalleryCardSurface)
 *
 * Uses strictly Geist + Geist Mono with card-proportional sizes so scaling from 1x to 3.15x
 * never overflows or falls back to Times New Roman.
 */

export function DesktopWorkPreview({
  work,
  lang = 'en',
  scrollOffset = 0,
}: {
  work: FeaturedWorkItem;
  lang?: Lang;
  scrollOffset?: number;
}) {
  const shiftY = Math.max(-72, Math.min(0, -scrollOffset * 72));
  const id = lang === 'id';

  if (work.id === 'xentra') {
    return (
      <div className="h-full w-full overflow-hidden bg-[#fff9fb] p-6 text-[#2b0d1d]">
        <div
          className="transition-transform duration-300 ease-out"
          style={{ transform: `translateY(${shiftY}px)` }}
        >
          <div className="flex items-center justify-between border-b border-[#9d2b5b]/12 pb-3">
            <div className="flex items-center gap-2">
              <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#9d2b5b] text-[10px] font-semibold text-white">
                X
              </span>
              <span className="text-xs font-semibold tracking-tight">CV Xentra Warehouse</span>
            </div>
            <div className="flex items-center gap-2 text-[10px]">
              <span className="rounded-md bg-[#fce8f0] px-2.5 py-1 font-medium text-[#9d2b5b]">
                {id ? 'Ekspor Excel / PDF' : 'Export Excel / PDF'}
              </span>
              <span className="rounded-md bg-[#9d2b5b] px-2.5 py-1 font-medium text-white">
                + Stock In / Out
              </span>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-3 gap-3">
            {[
              { label: id ? 'Total Barang' : 'Total Items', val: '1,248', note: '+4.2%', tone: '#9d2b5b' },
              { label: id ? 'Stok Menipis' : 'Low Stock', val: '12 SKU', note: id ? 'Perlu Restok' : 'Restock', tone: '#d9485f' },
              { label: id ? 'Transaksi' : 'Transactions', val: '384', note: id ? 'Otomatis' : 'Auto-Log', tone: '#2d7a5e' },
            ].map((stat) => (
              <div key={stat.label} className="rounded-xl border border-[#9d2b5b]/10 bg-white p-3.5">
                <p className="text-[10px] text-[#7a455d]">{stat.label}</p>
                <p className="mt-1 font-mono text-lg font-medium text-[#2b0d1d]">{stat.val}</p>
                <span className="mt-1 inline-block text-[9.5px] font-semibold" style={{ color: stat.tone }}>
                  {stat.note}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-4 grid grid-cols-12 gap-3">
            <div className="col-span-7 rounded-xl border border-[#9d2b5b]/10 bg-white p-4">
              <div className="flex items-center justify-between text-[10px] font-medium text-[#7a455d]">
                <span>{id ? 'Tren Stok Bulanan' : 'Monthly Stock Trend'}</span>
                <span className="text-[#9d2b5b]">Sep – Nov 2026</span>
              </div>
              <div className="mt-4 flex h-24 items-end gap-2">
                {[44, 68, 52, 82, 74, 94, 66, 86].map((h, i) => (
                  <div
                    key={i}
                    className="flex-1 rounded-t-md"
                    style={{
                      height: `${h}%`,
                      background:
                        i === 5
                          ? 'linear-gradient(180deg, #c64b84, #9d2b5b)'
                          : 'rgba(157, 43, 91, 0.18)',
                    }}
                  />
                ))}
              </div>
            </div>

            <div className="col-span-5 rounded-xl border border-[#9d2b5b]/10 bg-white p-4">
              <p className="text-[10px] font-medium text-[#7a455d]">
                {id ? 'Peringatan Stok' : 'Low-Stock Alerts'}
              </p>
              <div className="mt-3 space-y-2 text-[10px]">
                {[
                  { item: 'Dryer Belt 42mm', qty: '3 pcs', c: '#d9485f' },
                  { item: 'Valve Solenoid', qty: '7 pcs', c: '#d9822b' },
                  { item: 'Bearing 6205', qty: '28 pcs', c: '#2d7a5e' },
                ].map((row) => (
                  <div key={row.item} className="flex items-center justify-between rounded-lg bg-[#fff6f9] px-2.5 py-1.5">
                    <span className="truncate font-medium text-[#2b0d1d]">{row.item}</span>
                    <span className="shrink-0 font-semibold" style={{ color: row.c }}>
                      {row.qty}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (work.id === 'alquran-akbar') {
    return (
      <div className="h-full w-full overflow-hidden bg-[#172823] text-[#f7f2e8]">
        <div
          className="transition-transform duration-300 ease-out"
          style={{ transform: `translateY(${shiftY}px)` }}
        >
          <div className="flex items-center justify-between bg-[#f4ede2] px-6 py-3 text-[10px] font-medium tracking-wider text-[#263832]">
            <span>MUSEUM AL-QUR’AN AKBAR</span>
            <div className="flex items-center gap-4">
              <span>{id ? 'INFORMASI' : 'INFO'}</span>
              <span>{id ? 'LOKASI' : 'MAP'}</span>
              <span className="rounded bg-[#1f3b33] px-2.5 py-1 text-[#f4ede2]">
                {id ? 'PESAN TIKET' : 'BOOK TICKET'}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-12 gap-5 p-6">
            <div className="col-span-7 flex flex-col justify-center">
              <span className="text-[10px] uppercase tracking-[0.2em] text-[#e0b46a]">
                {id ? 'Wisata Religi Palembang' : 'Palembang Heritage Tourism'}
              </span>
              <h4 className="jk-mono mt-2.5 text-2xl leading-tight text-[#fff9ef] sm:text-3xl">
                {id
                  ? 'Ukiran Al-Qur’an 30 Juz terbesar di dunia.'
                  : 'World’s largest carved 30-Juz Al-Qur’an.'}
              </h4>
              <p className="mt-3 text-xs leading-relaxed text-[#cfd9d4]">
                {id
                  ? 'Informasi kunjungan resmi, peta lokasi, pilih tanggal, serta pembayaran QRIS tanpa antre.'
                  : 'Official visitor guide, interactive map, date picker, and instant QRIS online ticketing.'}
              </p>
              <div className="mt-4 flex gap-2.5 text-[10.5px]">
                <span className="rounded-md bg-[#e0b46a] px-3.5 py-1.5 font-semibold text-[#172823]">
                  {id ? 'Pesan Tiket QRIS' : 'Book with QRIS'}
                </span>
                <span className="rounded-md border border-[#e0b46a]/40 px-3.5 py-1.5 text-[#f4ede2]">
                  DOI MDP 2026
                </span>
              </div>
            </div>

            <div className="col-span-5 rounded-xl border border-[#e0b46a]/25 bg-[#20362f] p-4">
              <p className="text-[10px] uppercase tracking-wider text-[#e0b46a]">
                {id ? 'Jenis Tiket' : 'Ticket Tiers'}
              </p>
              <div className="mt-3 space-y-2 text-[11px]">
                <div className="flex justify-between rounded-lg bg-[#172823] px-3 py-2">
                  <span>{id ? 'Dewasa' : 'Adult'}</span>
                  <span className="font-semibold text-[#e0b46a]">Rp 20.000</span>
                </div>
                <div className="flex justify-between rounded-lg bg-[#172823] px-3 py-2">
                  <span>{id ? 'Pelajar / Anak' : 'Student / Child'}</span>
                  <span className="font-semibold text-[#e0b46a]">Rp 15.000</span>
                </div>
                <div className="flex justify-between rounded-lg bg-[#172823] px-3 py-2">
                  <span>{id ? 'Pembayaran' : 'Payment'}</span>
                  <span className="font-semibold text-[#8fe0b5]">QRIS Instant</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (work.id === 'nusaleka') {
    return (
      <div className="h-full w-full overflow-hidden bg-[#fcf6ef] p-6 text-[#2e1d16]">
        <div
          className="transition-transform duration-300 ease-out"
          style={{ transform: `translateY(${shiftY}px)` }}
        >
          <div className="flex items-center justify-between border-b border-[#b8503c]/15 pb-3">
            <span className="font-mono text-sm font-semibold tracking-tight text-[#b8503c]">
              NUSALEKA
            </span>
            <div className="flex gap-2 text-[10px] text-[#7a5447]">
              <span className="rounded-full bg-[#b8503c] px-2.5 py-0.5 text-white">
                {id ? 'Semua' : 'All'}
              </span>
              <span className="rounded-full bg-white px-2.5 py-0.5">Sumatera</span>
              <span className="rounded-full bg-white px-2.5 py-0.5">{id ? 'Jawa' : 'Java'}</span>
              <span className="rounded-full bg-white px-2.5 py-0.5">
                {id ? 'Favorit' : 'Favorites'}
              </span>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-12 gap-4">
            <div className="col-span-7 rounded-2xl bg-gradient-to-br from-[#b8503c] to-[#7c2b22] p-5 text-[#fff7f0]">
              <span className="text-[10px] uppercase tracking-widest text-[#ffd4c4]">
                {id ? 'Pilihan · Sumatera Barat' : 'Featured · West Sumatra'}
              </span>
              <h4 className="jk-mono mt-2 text-2xl">Malin Kundang</h4>
              <p className="mt-2 text-xs leading-relaxed text-[#ffe9df]">
                {id
                  ? 'Legenda pesisir Sumatera Barat dalam tata letak bacaan panjang yang tenang dan ramah mata.'
                  : 'Classic Indonesian folklore presented in a calm, distraction-free mobile reading layout.'}
              </p>
              <span className="mt-4 inline-block rounded-full bg-white px-3.5 py-1 text-[10px] font-semibold text-[#7c2b22]">
                {id ? 'Baca Cerita · 8 Menit' : 'Read Story · 8 Min'}
              </span>
            </div>

            <div className="col-span-5 space-y-2.5">
              {[
                { t: 'Danau Toba', r: id ? 'Sumatera Utara' : 'North Sumatra' },
                { t: 'Timun Mas', r: id ? 'Jawa Tengah' : 'Central Java' },
                { t: 'Si Pahit Lidah', r: id ? 'Sumatera Selatan' : 'South Sumatra' },
              ].map((story) => (
                <div key={story.t} className="rounded-xl border border-[#b8503c]/12 bg-white px-3.5 py-2.5">
                  <p className="text-xs font-semibold text-[#2e1d16]">{story.t}</p>
                  <p className="text-[10px] text-[#8a6052]">{story.r}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className="h-full w-full overflow-hidden p-6 text-[#fff6fa]"
      style={{
        background: 'linear-gradient(145deg, #3c122a 0%, #6d204b 60%, #9b3569 100%)',
      }}
    >
      <div
        className="transition-transform duration-300 ease-out"
        style={{ transform: `translateY(${shiftY}px)` }}
      >
        <div className="flex items-center justify-between border-b border-white/15 pb-3 text-[10px] uppercase tracking-widest">
          <span>UKM SENDRATA · UMDP</span>
          <span>CREATIVE LEAD · 2025–2026</span>
        </div>
        <div className="mt-6">
          <p className="text-[10.5px] uppercase tracking-[0.2em] text-[#ffc4df]">
            {id ? 'Identitas Visual & Acara Kampus' : 'Visual Identity & Campus Showcase'}
          </p>
          <h4 className="jk-mono mt-2.5 text-3xl leading-tight">
            {id
              ? 'Arahan kreatif seni & pementasan kampus.'
              : 'Creative direction for student arts & stage.'}
          </h4>
          <div className="mt-6 grid grid-cols-3 gap-3 text-xs">
            {[
              { k: id ? 'Arahan Visual' : 'Direction', v: 'Poster & Stage Kit' },
              { k: id ? 'Kolaborasi' : 'Teamwork', v: id ? 'Lintas Divisi' : 'Cross-Functional' },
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

export function MobileWorkPreview({
  work,
  lang = 'en',
}: {
  work: FeaturedWorkItem;
  lang?: Lang;
}) {
  const id = lang === 'id';

  if (work.id === 'xentra') {
    return (
      <div className="flex h-full flex-col justify-between bg-[#fff9fb] p-3.5 text-[#2b0d1d]">
        <div>
          <div className="flex items-center justify-between text-[9px] font-semibold text-[#9d2b5b]">
            <span>XENTRA</span>
            <span>OWNER</span>
          </div>
          <div className="mt-2.5 rounded-xl bg-[#9d2b5b] p-3 text-white">
            <p className="text-[8.5px] opacity-80">{id ? 'Stok Aktif' : 'Active Stock'}</p>
            <p className="mt-0.5 font-mono text-lg font-medium">1,248</p>
            <p className="mt-1 text-[8px] text-[#ffd4e7]">
              {id ? '12 item perlu restok' : '12 items low stock'}
            </p>
          </div>
          <div className="mt-3 space-y-1.5 text-[9px]">
            {[
              [id ? 'Masuk' : 'Stock In', '+42'],
              [id ? 'Keluar' : 'Stock Out', '-19'],
              ['PDF Report', id ? 'Siap' : 'Ready'],
            ].map(([k, v]) => (
              <div key={k} className="flex justify-between rounded-lg bg-white px-2.5 py-2 shadow-sm">
                <span className="text-[#6d3b52]">{k}</span>
                <span className="font-semibold text-[#9d2b5b]">{v}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-lg bg-[#fce7f0] py-1.5 text-center text-[8.5px] font-semibold text-[#9d2b5b]">
          {id ? 'Audit Tersinkron' : 'Audit Synced'}
        </div>
      </div>
    );
  }

  if (work.id === 'alquran-akbar') {
    return (
      <div className="flex h-full flex-col justify-between bg-[#f4ede2] p-3.5 text-[#1b2e28]">
        <div>
          <p className="text-center text-[8.5px] font-semibold uppercase tracking-widest text-[#2a5447]">
            {id ? 'Tiket QRIS' : 'QRIS Pass'}
          </p>
          <div className="mt-2.5 rounded-xl bg-[#1b2e28] p-3 text-center text-[#f7f2e8]">
            <p className="text-[8px] text-[#e0b46a]">Museum Al-Qur’an Akbar</p>
            <p className="mt-1 font-mono text-sm">Rp 40.000</p>
            <div className="mx-auto mt-2.5 grid h-16 w-16 grid-cols-5 gap-0.5 rounded-md bg-white p-1.5">
              {[1, 1, 0, 1, 1, 1, 0, 1, 0, 1, 0, 1, 1, 1, 0, 1, 0, 0, 1, 1, 1, 1, 0, 1, 0].map(
                (bit, idx) => (
                  <span key={idx} className={bit ? 'rounded-[1px] bg-[#1b2e28]' : 'bg-transparent'} />
                )
              )}
            </div>
            <p className="mt-2 text-[8px] text-[#9de3be]">
              {id ? 'Scan QRIS untuk Bayar' : 'Scan QRIS to Confirm'}
            </p>
          </div>
        </div>
        <div className="rounded-lg bg-[#1b2e28] py-1.5 text-center text-[8.5px] font-medium text-[#f4ede2]">
          {id ? 'Tiket Terkonfirmasi ✓' : 'Booking Confirmed ✓'}
        </div>
      </div>
    );
  }

  if (work.id === 'nusaleka') {
    return (
      <div className="flex h-full flex-col justify-between bg-[#fcf6ef] p-3.5 text-[#2e1d16]">
        <div>
          <div className="flex items-center justify-between text-[8.5px] font-semibold text-[#b8503c]">
            <span>← {id ? 'Katalog' : 'Catalog'}</span>
            <span>♥ {id ? 'Favorit' : 'Saved'}</span>
          </div>
          <div className="mt-2.5 rounded-xl bg-gradient-to-br from-[#b8503c] to-[#7c2b22] p-3 text-white">
            <p className="text-[7.5px] uppercase tracking-wider text-[#ffd5c6]">
              {id ? 'Sumatera Barat' : 'West Sumatra'}
            </p>
            <p className="mt-0.5 font-mono text-sm">Malin Kundang</p>
          </div>
          <p className="mt-2.5 text-[8.5px] leading-relaxed text-[#5c3e33]">
            {id
              ? 'Kisah pesisir Air Manis tentang seorang perantau muda yang berlayar jauh menyeberangi lautan...'
              : 'Along the coast of Air Manis lived a young sailor who set out across distant seas...'}
          </p>
        </div>
        <div className="flex justify-between border-t border-[#b8503c]/15 pt-2 text-[8px] font-medium text-[#b8503c]">
          <span>{id ? '8 Layar UI' : '8 Screens'}</span>
          <span>{id ? 'Filter Daerah' : 'Regions'}</span>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-full flex-col justify-between bg-[#381026] p-3.5 text-[#fff6fa]">
      <div>
        <p className="text-[8.5px] uppercase tracking-widest text-[#ffb8d7]">UKM Sendrata</p>
        <p className="jk-mono mt-2 text-base leading-tight">Creative Lead UMDP</p>
        <div className="mt-3 space-y-1.5 text-[8.5px]">
          <div className="rounded-lg bg-white/10 px-2.5 py-2">Visual Campaign</div>
          <div className="rounded-lg bg-white/10 px-2.5 py-2">Stage &amp; Poster Kit</div>
          <div className="rounded-lg bg-white/10 px-2.5 py-2">Team Coordination</div>
        </div>
      </div>
      <div className="rounded-lg bg-[#ffb8d7] py-1.5 text-center text-[8.5px] font-semibold text-[#381026]">
        UMDP Palembang
      </div>
    </div>
  );
}

/**
 * Clean card-proportional full-bleed website hero previews for the `#more` 3x3 zoom-out wall.
 * All text uses fixed card-scale px sizes (never viewport `vw`) + pure Geist / Geist Mono
 * so both `100vw` full-screen zoom (scale 3.15x) and settled 3x3 grid (scale 1x) stay razor-sharp & zero-clip!
 */
export function GalleryCardSurface({
  site,
  lang = 'en',
}: {
  site: GallerySiteItem;
  lang?: Lang;
}) {
  const id = lang === 'id';

  // 1. ARDOISE-STYLE FULL-BLEED CENTERPIECE (#5 — Al-Qur'an Akbar)
  if (site.layoutType === 'ardoise') {
    return (
      <div className="relative h-full w-full overflow-hidden bg-[#1a181e] text-white">
        <img src={site.image} alt={site.title} className="h-full w-full object-cover object-center" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-black/35" />

        <div className="absolute inset-x-0 top-0 flex items-center justify-between px-4 py-3 text-[9px] font-medium text-white/90">
          <span>Menu</span>
          <div className="flex gap-3">
            <span>{id ? 'Tentang' : 'About'}</span>
            <span>{id ? 'Kontak' : 'Contact'}</span>
          </div>
        </div>

        <div className="absolute inset-x-4 top-[48%] grid grid-cols-4 gap-2 border-t border-white/20 pt-2 text-[7.5px] leading-snug text-white/85">
          <span className="col-span-1 line-clamp-2">{site.subline}</span>
          <span>
            <strong className="block font-medium text-white">Palembang</strong>
            2026
          </span>
          <span>
            <strong className="block font-medium text-white">QRIS Ticket</strong>
            {id ? 'Online' : 'Booking'}
          </span>
          <span>
            <strong className="block font-medium text-white">MDP 5(2)</strong>
            DOI
          </span>
        </div>

        {/* Clean card-proportional display wordmark — zero overflow at any scale! */}
        <div className="absolute inset-x-3 bottom-1 text-center">
          <span className="jk-mono block select-none text-[66px] leading-[0.9] tracking-[-0.07em] text-white">
            {site.headline}
          </span>
        </div>
      </div>
    );
  }

  // 2. SLATEHOUSE-STYLE CRISP WHITE AGENCY SPLIT-SCREEN
  if (site.layoutType === 'slatehouse') {
    return (
      <div className="relative grid h-full w-full grid-cols-12 overflow-hidden bg-[#faf8f7] p-4 text-[#181415]">
        <div className="col-span-6 flex flex-col justify-between pr-2.5">
          <span className="text-[7px] font-semibold uppercase tracking-[0.14em] text-[#7c6f72]">
            UI/UX · DASHBOARD
          </span>
          <div>
            <h4 className="whitespace-pre-line font-sans text-[18px] font-semibold leading-[1.08] tracking-[-0.03em]">
              {site.headline}
            </h4>
            <p className="mt-1.5 text-[8.5px] leading-relaxed text-[#6b5d61]">{site.subline}</p>
            <div className="mt-2.5 flex items-center gap-2 text-[8px]">
              <span className="rounded-md bg-[#181415] px-2 py-1 font-medium text-white">
                {id ? 'Lihat alur' : 'View flow'}
              </span>
              <span className="text-[#6b5d61]">Figma</span>
            </div>
          </div>
          <div className="flex gap-2.5 text-[6.5px] uppercase tracking-wider text-[#9c8c90]">
            <span>FLOW</span>
            <span>UI</span>
            <span>HANDOFF</span>
          </div>
        </div>
        <div className="col-span-6 overflow-hidden rounded-lg">
          <img src={site.image} alt={site.title} className="h-full w-full object-cover" />
        </div>
      </div>
    );
  }

  // 3. LIORÉ-STYLE DARK LUXURY EDITORIAL SPLIT
  if (site.layoutType === 'liore') {
    return (
      <div className="relative grid h-full w-full grid-cols-12 overflow-hidden bg-[#141113] text-[#fff5f8]">
        <div className="col-span-6 flex flex-col justify-between p-5">
          <span className="font-mono text-[7.5px] tracking-[0.14em] text-white/70">
            {site.subline}
          </span>
          <h4 className="jk-mono whitespace-pre-line text-[18px] leading-[1.12] text-white">
            {site.headline}
          </h4>
          <span className="text-[7.5px] text-white/55">DOI 10.35957 · 2026</span>
        </div>
        <div className="col-span-6 h-full overflow-hidden">
          <img src={site.image} alt={site.title} className="h-full w-full object-cover" />
        </div>
      </div>
    );
  }

  // 4. LIVIA-STYLE AIRY WATERCOLOR CENTERED EDITORIAL
  if (site.layoutType === 'livia') {
    return (
      <div className="relative h-full w-full overflow-hidden bg-[#f7f4ee] text-[#28384a]">
        <img src={site.image} alt={site.title} className="h-full w-full object-cover object-bottom" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#faf7f1]/92 via-[#faf7f1]/35 to-transparent" />
        <div className="absolute inset-x-4 top-[14%] text-center">
          <span className="inline-block rounded-full border border-[#28384a]/20 px-2.5 py-0.5 text-[7px] uppercase tracking-[0.16em]">
            {site.subline}
          </span>
          <h4 className="jk-mono mt-2 text-[28px] text-[#1f2f40]">{site.headline}</h4>
        </div>
      </div>
    );
  }

  // 5. FLORILEGIUM-STYLE SUNLIT LANDSCAPE SAAS HERO
  if (site.layoutType === 'florilegium') {
    return (
      <div className="relative h-full w-full overflow-hidden bg-[#1b3328] text-white">
        <img src={site.image} alt={site.title} className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/48 via-black/20 to-black/55" />
        <div className="absolute inset-x-5 top-[15%] text-center">
          <h4 className="whitespace-pre-line font-sans text-[19px] font-light leading-[1.12] tracking-[-0.03em]">
            {site.headline}
          </h4>
          <div className="mx-auto mt-2.5 inline-flex items-center rounded-full bg-white/20 px-3 py-1 text-[7.5px] backdrop-blur-md">
            <span>{site.subline}</span>
          </div>
          <div className="mt-2.5">
            <span className="rounded-md bg-white px-2.5 py-1 text-[8px] font-semibold text-[#182c23]">
              {id ? 'Buka dashboard' : 'Open dashboard'}
            </span>
          </div>
        </div>
      </div>
    );
  }

  // 6. TIERRA-STYLE WARM STUDIO OVERLAY
  if (site.layoutType === 'tierra') {
    return (
      <div className="relative h-full w-full overflow-hidden bg-[#3b212d] text-white">
        <img src={site.image} alt={site.title} className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/25" />
        <div className="absolute inset-x-4 top-3 flex justify-between text-[7.5px] tracking-widest text-white/85">
          <span>TIERRA</span>
          <span>{site.subline}</span>
        </div>
        <div className="absolute inset-x-4 top-[44%] text-center">
          <h4 className="jk-mono text-[28px] text-white drop-shadow">{site.headline}</h4>
        </div>
      </div>
    );
  }

  // 7. SOREL-STYLE MOODY MONOCHROME ART DIRECTION
  if (site.layoutType === 'sorel') {
    return (
      <div className="relative h-full w-full overflow-hidden bg-[#121214] text-white">
        <img src={site.image} alt={site.title} className="h-full w-full object-cover opacity-85" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/65 via-black/20 to-transparent" />
        <div className="absolute left-4 top-3.5 text-[7.5px] font-medium tracking-wider text-white/75">
          {site.subline}
        </div>
        <div className="absolute bottom-5 left-4">
          <h4 className="whitespace-pre-line font-sans text-[21px] font-light leading-[1.1] tracking-[-0.03em]">
            {site.headline}
          </h4>
        </div>
      </div>
    );
  }

  // 8. GATELESS-STYLE CLEAN STUDIO PORTAL
  if (site.layoutType === 'gateless') {
    return (
      <div className="relative h-full w-full overflow-hidden bg-[#331a26] text-white">
        <img src={site.image} alt={site.title} className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/52 via-black/15 to-transparent" />
        <div className="absolute left-4 top-[22%]">
          <span className="text-[7px] uppercase tracking-[0.16em] text-white/80">{site.subline}</span>
          <h4 className="mt-1.5 whitespace-pre-line font-sans text-[19px] font-light leading-[1.12]">
            {site.headline}
          </h4>
        </div>
      </div>
    );
  }

  // 9. HALF-TIME STYLE BRIGHT MINIMALIST EDITORIAL TECH
  return (
    <div className="relative h-full w-full overflow-hidden bg-[#faf6f8] text-[#28111e]">
      <img src={site.image} alt={site.title} className="h-full w-full object-cover opacity-50" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#faf6f8]/95 via-[#faf6f8]/75 to-transparent" />
      <div className="absolute inset-x-4 top-3.5 flex items-center justify-between text-[7.5px] font-medium text-[#7e5a6b]">
        <span>{site.subline}</span>
        <span className="rounded-full bg-[#d43279] px-2 py-0.5 text-[7px] text-white">Specs</span>
      </div>
      <div className="absolute inset-x-4 bottom-5">
        <h4 className="whitespace-pre-line font-sans text-[20px] font-light leading-[1.12] tracking-[-0.03em]">
          {site.headline}
        </h4>
      </div>
    </div>
  );
}
