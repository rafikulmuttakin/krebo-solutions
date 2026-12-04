import React, { useEffect, useState } from 'react';
import {
  Bell,
  Bot,
  Check,
  CheckCircle2,
  Cpu,
  Droplets,
  Globe,
  MessageCircle,
  Minus,
  Network,
  Plus,
  Printer,
  RefreshCw,
  Send,
  Smartphone,
  Store,
  Zap,
} from 'lucide-react';
import { buildWhatsAppUrl } from '../config/site';
import { HeroGoalOption, Lang } from '../types';
import { Reveal } from './MotionReveal';
import { SectionHeader } from './SectionHeader';

type DemoTab = HeroGoalOption['demoTab'];

interface SolutionsPlaygroundProps {
  lang: Lang;
  activeTab: DemoTab;
  onChangeTab: (tab: DemoTab) => void;
}

export const SolutionsPlayground: React.FC<SolutionsPlaygroundProps> = ({
  lang,
  activeTab,
  onChangeTab,
}) => {
  // 1. Website
  const [webView, setWebView] = useState<'dashboard' | 'store'>('dashboard');
  const [dayIdx, setDayIdx] = useState(4);
  const dailyData = [
    { day: { id: 'Sen', en: 'Mon' }, h: 48, text: 'Rp 3,2 jt' },
    { day: { id: 'Sel', en: 'Tue' }, h: 62, text: 'Rp 4,1 jt' },
    { day: { id: 'Rab', en: 'Wed' }, h: 56, text: 'Rp 3,7 jt' },
    { day: { id: 'Kam', en: 'Thu' }, h: 80, text: 'Rp 5,4 jt' },
    { day: { id: 'Jum', en: 'Fri' }, h: 95, text: 'Rp 6,9 jt' },
    { day: { id: 'Sab', en: 'Sat' }, h: 74, text: 'Rp 4,9 jt' },
  ];

  // 2. Mobile
  const [phoneTab, setPhoneTab] = useState<'beranda' | 'tugas'>('beranda');
  const [notifVisible, setNotifVisible] = useState(false);

  // 3. AI Agent
  const [aiInput, setAiInput] = useState('');
  const [chats, setChats] = useState<{ from: 'user' | 'ai'; text: string }[]>([]);

  useEffect(() => {
    setChats([
      {
        from: 'user',
        text:
          lang === 'id'
            ? 'Halo, bisa bantu buatkan website & kasir?'
            : 'Hi, can you build a website & POS?',
      },
      {
        from: 'ai',
        text:
          lang === 'id'
            ? 'Bisa! Estimasi selesai 2–4 minggu dan langsung dibimbing sampai lancar. Mau saya sambungkan ke tim kami di WhatsApp?'
            : 'Yes! Delivery takes 2–4 weeks including full training. Would you like to connect on WhatsApp?',
      },
    ]);
  }, [lang]);

  // 4. POS Business
  const menu = [
    { id: 'a', name: { id: 'Kopi Susu', en: 'Iced Latte' }, price: 18000 },
    { id: 'b', name: { id: 'Roti Bakar', en: 'Toasted Bread' }, price: 22000 },
    { id: 'c', name: { id: 'Paket Hemat', en: 'Value Bundle' }, price: 35000 },
  ];
  const [cart, setCart] = useState<Record<string, number>>({ a: 2, c: 1 });
  const [printed, setPrinted] = useState(false);
  const totalPos = menu.reduce((s, m) => s + m.price * (cart[m.id] || 0), 0);

  // 5. Infra (Network & Server)
  const [backupActive, setBackupActive] = useState(false);

  // 6. IoT
  const [moisture, setMoisture] = useState(35);
  const pumpOn = moisture < 45;

  const tabs: { id: DemoTab; label: { id: string; en: string }; icon: React.ReactNode }[] = [
    { id: 'website', label: { id: 'Website & Toko', en: 'Website & Store' }, icon: <Globe className="h-4 w-4 shrink-0" /> },
    { id: 'ai', label: { id: 'AI Agent', en: 'AI Agent' }, icon: <Bot className="h-4 w-4 shrink-0" /> },
    { id: 'mobile', label: { id: 'Aplikasi HP', en: 'Mobile App' }, icon: <Smartphone className="h-4 w-4 shrink-0" /> },
    { id: 'business', label: { id: 'Kasir & Stok', en: 'POS & Stock' }, icon: <Store className="h-4 w-4 shrink-0" /> },
    { id: 'infra', label: { id: 'Jaringan & Server', en: 'Network & Server' }, icon: <Network className="h-4 w-4 shrink-0" /> },
    { id: 'iot', label: { id: 'Alat Pintar IoT', en: 'Smart IoT' }, icon: <Cpu className="h-4 w-4 shrink-0" /> },
  ];

  const sendAiChat = (preset?: string) => {
    const q = (preset ?? aiInput).trim();
    if (!q) return;
    const lower = q.toLowerCase();
    const reply =
      lower.includes('harga') || lower.includes('biaya') || lower.includes('price')
        ? lang === 'id'
          ? 'Biaya menyesuaikan kebutuhan mulai dari Rp 2 jutaan dan bisa dicicil per tahap. Cek kalkulator di bawah ya!'
          : 'Projects start around IDR 2M with milestone payments. Try our estimator below!'
        : lower.includes('jadwal') || lower.includes('booking')
          ? lang === 'id'
            ? 'Jadwal konsultasi gratis tersedia hari ini! Klik tombol WhatsApp untuk pilih jam.'
            : 'Free consultation slots are open today! Tap WhatsApp to pick a time.'
          : lower.includes('laporan') || lower.includes('rekap') || lower.includes('summary')
            ? lang === 'id'
              ? 'Rekap otomatis siap: 42 transaksi selesai hari ini, stok aman, dan laporan sudah dikirim ke dashboard!'
              : 'Auto-summary ready: 42 transactions completed today, stock healthy, report synced!'
            : lang === 'id'
              ? 'Perintah diproses AI Agent! Data otomatis tersimpan dan siap diteruskan ke tim atau channel mana saja.'
              : 'Processed by AI Agent! Data saved automatically and ready to route across your channels.';

    setChats((prev) => [...prev.slice(-2), { from: 'user', text: q }, { from: 'ai', text: reply }]);
    if (!preset) setAiInput('');
  };

  return (
    <section
      id="demos"
      className="scroll-mt-16 border-b border-slate-200 bg-white py-10 sm:py-14 lg:py-16 dark:border-slate-800/80 dark:bg-slate-950"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={lang === 'id' ? 'SIMULASI INTERAKTIF' : 'INTERACTIVE DEMOS'}
          title={lang === 'id' ? 'Coba Sendiri Cara Kerjanya' : 'See & Test How Everything Works'}
          subtitle={
            lang === 'id'
              ? 'Pilih salah satu bidang di bawah lalu klik tombolnya untuk melihat simulasi nyata yang mudah dipahami.'
              : 'Select any solution below and interact with a simple live preview.'
          }
        />

        {/* Clean Responsive Grid Tabs */}
        <Reveal delayMs={80}>
          <div className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
            {tabs.map((t) => {
              const active = activeTab === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => onChangeTab(t.id)}
                  className={`flex min-h-[46px] min-w-0 items-center justify-center gap-1.5 rounded-2xl border px-2.5 py-2.5 text-center text-[11px] font-bold leading-tight transition-all duration-200 ease-soft active:scale-[0.98] min-[380px]:gap-2 min-[380px]:text-xs sm:px-3 ${
                    active
                      ? 'border-maroon-700 bg-maroon-600 text-white shadow-[0_8px_18px_-5px_rgba(92,0,23,0.48)]'
                      : 'border-slate-200 bg-white text-slate-700 shadow-sm hover:border-maroon-300 hover:bg-maroon-50/40 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800'
                  }`}
                >
                  {t.icon}
                  <span>{t.label[lang]}</span>
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Raised Demo Stage */}
        <Reveal delayMs={140}>
          <div className="surface-card mt-5 overflow-hidden border-t-4 border-t-maroon-600 bg-slate-50/60 p-4 sm:p-6 lg:p-7 dark:border-t-maroon-500">
            <div key={activeTab} className="animate-panel-in flex flex-col justify-center md:min-h-[260px]">
              {activeTab === 'website' && (
                <div className="grid items-center gap-6 md:grid-cols-12">
                  <div className="min-w-0 space-y-4 md:col-span-5">
                    <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">
                      {lang === 'id' ? 'Website yang Bisa Sekaligus Cek Laporan' : 'Business Website + Live Sales Reports'}
                    </h3>
                    <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {lang === 'id'
                        ? 'Pelanggan melihat katalog toko yang rapi, sementara pemilik usaha bisa memantau pemasukan harian langsung dari HP.'
                        : 'Customers browse a clean store catalog while owners check daily revenue from any device.'}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => setWebView('dashboard')}
                        className={`min-h-[40px] rounded-xl px-4 py-2 text-xs font-bold transition-all duration-200 active:scale-[0.98] ${
                          webView === 'dashboard'
                            ? 'bg-maroon-600 text-white shadow-sm'
                            : 'border border-slate-200 bg-white text-slate-700 hover:border-maroon-300 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200'
                        }`}
                      >
                        {lang === 'id' ? 'Lihat Laporan Omzet' : 'Sales Dashboard'}
                      </button>
                      <button
                        type="button"
                        onClick={() => setWebView('store')}
                        className={`min-h-[40px] rounded-xl px-4 py-2 text-xs font-bold transition-all duration-200 active:scale-[0.98] ${
                          webView === 'store'
                            ? 'bg-maroon-600 text-white shadow-sm'
                            : 'border border-slate-200 bg-white text-slate-700 hover:border-maroon-300 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200'
                        }`}
                      >
                        {lang === 'id' ? 'Lihat Tampilan Toko' : 'Storefront'}
                      </button>
                    </div>
                  </div>

                  <div className="min-w-0 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5 md:col-span-7 dark:border-slate-800 dark:bg-slate-950">
                    {webView === 'dashboard' ? (
                      <div className="animate-panel-in">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div>
                            <div className="text-xs text-slate-500">
                              {lang === 'id' ? 'Ketuk batang hari untuk cek omzet:' : 'Tap any day bar:'}
                            </div>
                            <div className="mt-0.5 text-xl font-extrabold text-slate-900 dark:text-white">
                              {dailyData[dayIdx].day[lang]}: {dailyData[dayIdx].text}
                            </div>
                          </div>
                          <span className="rounded-full bg-maroon-50 px-3 py-1 text-xs font-bold text-maroon-600 dark:bg-maroon-950/60 dark:text-maroon-300">
                            +18%
                          </span>
                        </div>
                        <div className="mt-5 flex h-32 items-end gap-1.5 sm:gap-3">
                          {dailyData.map((d, idx) => (
                            <button
                              key={d.day.id}
                              type="button"
                              onClick={() => setDayIdx(idx)}
                              className="flex flex-1 flex-col items-center gap-1.5"
                            >
                              <div className="flex h-24 w-full items-end">
                                <div
                                  style={{ height: `${d.h}%` }}
                                  className={`w-full rounded-t-xl transition-all duration-300 ease-soft ${
                                    dayIdx === idx
                                      ? 'bg-maroon-600 dark:bg-maroon-500'
                                      : 'bg-slate-200 hover:bg-maroon-300 dark:bg-slate-800 dark:hover:bg-maroon-800'
                                  }`}
                                />
                              </div>
                              <span className="text-xs font-bold text-slate-500">{d.day[lang]}</span>
                            </button>
                          ))}
                        </div>
                      </div>
                    ) : (
                      <div className="animate-panel-in grid gap-3 sm:grid-cols-2">
                        {[
                          {
                            name: { id: 'Produk Unggulan A', en: 'Featured Product A' },
                            price: 'Rp 150.000',
                            tag: { id: 'Stok Tersedia', en: 'In Stock' },
                          },
                          {
                            name: { id: 'Paket Layanan B', en: 'Service Bundle B' },
                            price: 'Rp 450.000',
                            tag: { id: 'Terlaris', en: 'Best Seller' },
                          },
                        ].map((p) => (
                          <div key={p.name.id} className="rounded-xl border border-slate-200 p-4 dark:border-slate-800">
                            <span className="rounded bg-maroon-50 px-2 py-0.5 text-[11px] font-bold text-maroon-600 dark:bg-maroon-950/60 dark:text-maroon-300">
                              {p.tag[lang]}
                            </span>
                            <div className="mt-2 text-sm font-bold">{p.name[lang]}</div>
                            <div className="mt-1 text-base font-extrabold text-maroon-600 dark:text-maroon-300">
                              {p.price}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              )}

              {activeTab === 'ai' && (
                <div className="grid items-center gap-6 md:grid-cols-12">
                  <div className="min-w-0 space-y-4 md:col-span-5">
                    <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">
                      {lang === 'id' ? 'AI Agent Serba Bisa untuk Pelanggan & Operasional' : 'Versatile AI Agent for Support & Operations'}
                    </h3>
                    <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {lang === 'id'
                        ? 'Bisa dipasang di Website, WhatsApp, Telegram, hingga sistem internal kantor. Ketuk contoh perintah di bawah atau ketik permintaan Anda sendiri.'
                        : 'Works across Web, WhatsApp, Telegram, and internal workflows. Tap an example below or type your own prompt.'}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {[
                        lang === 'id' ? 'Tanya harga paket?' : 'Ask pricing?',
                        lang === 'id' ? 'Jadwal konsultasi?' : 'Booking schedule?',
                        lang === 'id' ? 'Rekap laporan hari ini' : 'Today report summary',
                      ].map((q) => (
                        <button
                          key={q}
                          type="button"
                          onClick={() => sendAiChat(q)}
                          className="rounded-xl border border-maroon-200 bg-white px-3.5 py-2 text-xs font-bold text-maroon-600 transition-all duration-200 hover:bg-maroon-50 active:scale-[0.98] dark:border-maroon-500/30 dark:bg-slate-950 dark:text-maroon-300"
                        >
                          “{q}”
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="min-w-0 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm md:col-span-7 dark:border-slate-800 dark:bg-slate-950">
                    <div className="max-h-56 space-y-2.5 overflow-y-auto pr-1">
                      {chats.map((c, idx) => (
                        <div key={idx} className={`animate-panel-in flex ${c.from === 'user' ? 'justify-end' : 'justify-start'}`}>
                          <div
                            className={`max-w-[85%] break-words rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                              c.from === 'user'
                                ? 'bg-maroon-600 text-white'
                                : 'bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-100'
                            }`}
                          >
                            {c.text}
                          </div>
                        </div>
                      ))}
                    </div>
                    <form
                      onSubmit={(e) => {
                        e.preventDefault();
                        sendAiChat();
                      }}
                      className="mt-3 flex gap-2 border-t border-slate-100 pt-3 dark:border-slate-800"
                    >
                      <input
                        type="text"
                        value={aiInput}
                        onChange={(e) => setAiInput(e.target.value)}
                        placeholder={lang === 'id' ? 'Ketik pertanyaan di sini...' : 'Type your question...'}
                        className="min-w-0 flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm outline-none transition focus:border-maroon-500 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                      />
                      <button
                        type="submit"
                        aria-label={lang === 'id' ? 'Kirim' : 'Send'}
                        className="inline-flex min-h-[42px] shrink-0 items-center gap-1.5 rounded-xl bg-maroon-600 px-4 py-2 text-xs font-bold text-white transition-all duration-200 hover:bg-maroon-700 active:scale-[0.98]"
                      >
                        <Send className="h-4 w-4" />
                        <span className="hidden sm:inline">{lang === 'id' ? 'Kirim' : 'Send'}</span>
                      </button>
                    </form>
                  </div>
                </div>
              )}

              {activeTab === 'mobile' && (
                <div className="grid items-center gap-6 md:grid-cols-12">
                  <div className="min-w-0 space-y-4 md:col-span-6">
                    <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">
                      {lang === 'id' ? 'Aplikasi HP Praktis untuk Pelanggan & Karyawan' : 'Simple Mobile Apps for Buyers & Staff'}
                    </h3>
                    <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {lang === 'id'
                        ? 'Desain tombol besar yang nyaman disentuh. Tekan tombol di bawah untuk melihat notifikasi langsung muncul di HP.'
                        : 'Comfortable mobile navigation with instant push alerts. Try triggering a demo notification below.'}
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setNotifVisible(true);
                        setTimeout(() => setNotifVisible(false), 3000);
                      }}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-maroon-600 px-5 py-2.5 text-xs font-bold text-white shadow-md shadow-maroon-600/20 transition-all duration-200 hover:bg-maroon-700 active:scale-[0.98]"
                    >
                      <Zap className="h-4 w-4 shrink-0" />
                      <span>{lang === 'id' ? 'Coba Munculkan Notifikasi HP' : 'Trigger Mobile Alert'}</span>
                    </button>
                  </div>

                  <div className="flex min-w-0 justify-center md:col-span-6">
                    <div className="w-full max-w-[300px] rounded-[1.8rem] border-4 border-slate-800 bg-white p-4 shadow-lg dark:border-slate-700 dark:bg-slate-950">
                      {notifVisible && (
                        <div className="animate-panel-in mb-3 flex items-center gap-2 rounded-xl bg-maroon-600 px-3 py-2 text-xs font-bold text-white">
                          <Bell className="h-3.5 w-3.5 shrink-0" />
                          <span>
                            {lang === 'id'
                              ? 'Pesanan baru #104 masuk & dibayar!'
                              : 'New order #104 received & paid!'}
                          </span>
                        </div>
                      )}
                      <div className="flex gap-2 rounded-xl bg-slate-100 p-1 dark:bg-slate-900">
                        {(['beranda', 'tugas'] as const).map((t) => (
                          <button
                            key={t}
                            type="button"
                            onClick={() => setPhoneTab(t)}
                            className={`flex-1 rounded-lg py-2 text-xs font-bold capitalize transition-all duration-200 ${
                              phoneTab === t
                                ? 'bg-maroon-600 text-white shadow-sm'
                                : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                            }`}
                          >
                            {t === 'beranda' ? (lang === 'id' ? 'Ringkasan' : 'Summary') : lang === 'id' ? 'Daftar Tugas' : 'Tasks'}
                          </button>
                        ))}
                      </div>
                      <div className="mt-4">
                        {phoneTab === 'beranda' ? (
                          <div className="animate-panel-in rounded-2xl bg-gradient-to-br from-maroon-600 to-maroon-800 p-4 text-white">
                            <div className="text-xs text-maroon-100">{lang === 'id' ? 'Transaksi Hari Ini' : 'Today Activity'}</div>
                            <div className="mt-1 text-2xl font-extrabold">
                              {lang === 'id' ? '28 Selesai' : '28 Completed'}
                            </div>
                            <div className="mt-2 text-xs text-maroon-100">
                              {lang === 'id' ? 'Sinkron otomatis ke kantor ✓' : 'Auto-synced with office ✓'}
                            </div>
                          </div>
                        ) : (
                          <div className="animate-panel-in space-y-2 text-xs">
                            {[
                              { id: 'Kirim Order Cabang Timur', en: 'Deliver East Branch Order' },
                              { id: 'Cek Stok Gudang', en: 'Verify Warehouse Stock' },
                            ].map((job) => (
                              <div key={job.id} className="flex items-center justify-between gap-2 rounded-xl border border-slate-200 p-3 dark:border-slate-800">
                                <span className="font-bold">{job[lang]}</span>
                                <span className="font-bold text-maroon-600 dark:text-maroon-300">✓</span>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'business' && (
                <div className="grid gap-6 md:grid-cols-12">
                  <div className="min-w-0 space-y-2.5 md:col-span-6">
                    <h3 className="mb-3 text-lg font-extrabold text-slate-900 dark:text-white">
                      {lang === 'id' ? 'Kasir Cepat Tanpa Salah Hitung' : 'Fast Error-Free Cashier'}
                    </h3>
                    {menu.map((item) => (
                      <div key={item.id} className="flex items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-3.5 dark:border-slate-800 dark:bg-slate-950">
                        <div className="min-w-0">
                          <div className="truncate text-sm font-bold">{item.name[lang]}</div>
                          <div className="text-xs text-slate-500">Rp {item.price.toLocaleString('id-ID')}</div>
                        </div>
                        <div className="flex shrink-0 items-center gap-2">
                          <button
                            type="button"
                            aria-label="Decrease"
                            onClick={() => {
                              setPrinted(false);
                              setCart((c) => ({ ...c, [item.id]: Math.max(0, (c[item.id] || 0) - 1) }));
                            }}
                            className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 transition hover:border-maroon-300 hover:bg-maroon-50/40 active:scale-95 dark:border-slate-700"
                          >
                            <Minus className="h-4 w-4" />
                          </button>
                          <span className="w-5 text-center text-sm font-extrabold">{cart[item.id] || 0}</span>
                          <button
                            type="button"
                            aria-label="Increase"
                            onClick={() => {
                              setPrinted(false);
                              setCart((c) => ({ ...c, [item.id]: (c[item.id] || 0) + 1 }));
                            }}
                            className="flex h-9 w-9 items-center justify-center rounded-xl bg-maroon-600 text-white transition hover:bg-maroon-700 active:scale-95"
                          >
                            <Plus className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="flex min-w-0 flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:col-span-6 dark:border-slate-800 dark:bg-slate-950">
                    <div>
                      <div className="border-b border-dashed border-slate-200 pb-3 text-sm font-extrabold dark:border-slate-800">
                        {lang === 'id' ? 'Ringkasan Struk Kasir' : 'Receipt Preview'}
                      </div>
                      <div className="my-4 space-y-2 text-sm text-slate-600 dark:text-slate-300">
                        {menu.map((m) =>
                          (cart[m.id] || 0) > 0 ? (
                            <div key={m.id} className="flex justify-between gap-2">
                              <span className="truncate">
                                {m.name[lang]} x{cart[m.id]}
                              </span>
                              <span className="shrink-0 font-bold">
                                Rp {(m.price * cart[m.id]).toLocaleString('id-ID')}
                              </span>
                            </div>
                          ) : null
                        )}
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between border-t border-dashed border-slate-200 pt-3 text-base font-extrabold dark:border-slate-800">
                        <span>Total</span>
                        <span>Rp {totalPos.toLocaleString('id-ID')}</span>
                      </div>
                      <div className="mt-4 flex gap-2">
                        <button
                          type="button"
                          disabled={totalPos === 0}
                          onClick={() => setPrinted(true)}
                          className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl bg-maroon-600 px-4 py-2.5 text-xs font-bold text-white shadow-md shadow-maroon-600/20 transition-all duration-200 hover:bg-maroon-700 active:scale-[0.98] disabled:opacity-40"
                        >
                          <Printer className="h-4 w-4 shrink-0" />
                          <span>{printed ? (lang === 'id' ? 'Struk Tercetak ✓' : 'Printed ✓') : lang === 'id' ? 'Bayar & Cetak Struk' : 'Pay & Print'}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setCart({ a: 1, b: 0, c: 0 });
                            setPrinted(false);
                          }}
                          aria-label="Reset cart"
                          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-slate-200 transition hover:bg-slate-50 active:scale-95 dark:border-slate-700"
                        >
                          <RefreshCw className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'infra' && (
                <div className="grid items-center gap-6 md:grid-cols-12">
                  <div className="min-w-0 space-y-4 md:col-span-6">
                    <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">
                      {lang === 'id' ? 'Internet Kantor & Server Tetap Nyala Saat Ada Gangguan' : 'Office WiFi & Server Stay Online During Outages'}
                    </h3>
                    <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {lang === 'id'
                        ? 'Tekan tombol di bawah untuk menguji apa yang terjadi saat internet utama kantor tiba-tiba putus.'
                        : 'Click below to test what happens when your primary office internet disconnects.'}
                    </p>
                    <button
                      type="button"
                      onClick={() => setBackupActive(!backupActive)}
                      className={`min-h-[44px] rounded-xl px-5 py-2.5 text-xs font-bold text-white shadow-md transition-all duration-200 active:scale-[0.98] ${
                        backupActive
                          ? 'bg-emerald-600 hover:bg-emerald-700 shadow-emerald-600/20'
                          : 'bg-maroon-600 hover:bg-maroon-700 shadow-maroon-600/20'
                      }`}
                    >
                      {backupActive
                        ? lang === 'id'
                          ? 'Kembalikan Internet Utama'
                          : 'Restore Main Internet'
                        : lang === 'id'
                          ? 'Simulasi Internet Utama Putus'
                          : 'Simulate Main ISP Outage'}
                    </button>
                  </div>
                  <div className="min-w-0 space-y-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5 md:col-span-6 dark:border-slate-800 dark:bg-slate-950">
                    <div className="flex flex-col gap-1 rounded-xl bg-slate-50 p-3.5 text-sm sm:flex-row sm:items-center sm:justify-between dark:bg-slate-900">
                      <span className="font-bold">
                        {lang === 'id' ? 'Jalur Internet' : 'Internet Link'}
                      </span>
                      <span className="font-bold text-emerald-600 dark:text-emerald-400">
                        {backupActive
                          ? lang === 'id'
                            ? 'Pindah ke Jalur Cadangan ✓'
                            : 'Switched to Backup Link ✓'
                          : lang === 'id'
                            ? 'Jalur Utama Lancar ✓'
                            : 'Primary Link Healthy ✓'}
                      </span>
                    </div>
                    <div className="flex flex-col gap-1 rounded-xl bg-slate-50 p-3.5 text-sm sm:flex-row sm:items-center sm:justify-between dark:bg-slate-900">
                      <span className="font-bold">
                        {lang === 'id' ? 'Kasir, Website & Data' : 'POS, Website & Data'}
                      </span>
                      <span className="inline-flex items-center gap-1.5 font-bold text-emerald-600 dark:text-emerald-400">
                        <CheckCircle2 className="h-4 w-4 shrink-0" />
                        <span>{lang === 'id' ? 'Tetap Online & Aman' : 'Online & Protected'}</span>
                      </span>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'iot' && (
                <div className="grid items-center gap-6 md:grid-cols-12">
                  <div className="min-w-0 space-y-3 md:col-span-6">
                    <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">
                      {lang === 'id' ? 'Alat Pintar Bekerja Sendiri & Terpantau dari HP' : 'Smart Devices Work Automatically & Report to Phone'}
                    </h3>
                    <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {lang === 'id'
                        ? 'Geser slider kelembaban tanah di samping. Saat tanah kering (< 45%), pompa penyiram menyala otomatis.'
                        : 'Slide soil moisture on the right. Below 45%, the irrigation pump turns on automatically.'}
                    </p>
                  </div>
                  <div className="min-w-0 space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:col-span-6 dark:border-slate-800 dark:bg-slate-950">
                    <div>
                      <div className="flex justify-between text-sm font-bold">
                        <span>{lang === 'id' ? 'Kelembaban Tanah' : 'Soil Moisture'}</span>
                        <span className={pumpOn ? 'text-maroon-600 dark:text-maroon-300' : 'text-emerald-600 dark:text-emerald-400'}>
                          {moisture}%
                        </span>
                      </div>
                      <input
                        type="range"
                        min={15}
                        max={85}
                        value={moisture}
                        onChange={(e) => setMoisture(Number(e.target.value))}
                        className="mt-2 h-2 w-full accent-maroon-600"
                      />
                    </div>
                    <div
                      className={`flex items-center gap-2 rounded-xl p-4 text-sm font-bold transition-colors duration-300 ${
                        pumpOn
                          ? 'bg-maroon-50 text-maroon-600 dark:bg-maroon-950/60 dark:text-maroon-200'
                          : 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300'
                      }`}
                    >
                      {pumpOn ? <Droplets className="h-4 w-4 shrink-0" /> : <Check className="h-4 w-4 shrink-0" />}
                      <span>
                        {pumpOn
                          ? lang === 'id'
                            ? 'Pompa Air MENYALA Otomatis (Tanah kering)'
                            : 'Water Pump ON Automatically'
                          : lang === 'id'
                            ? 'Kelembaban Cukup — Pompa Siaga'
                            : 'Moisture Healthy — Pump Standby'}
                      </span>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="mt-6 flex justify-end border-t border-slate-200/80 pt-4 dark:border-slate-800">
              <a
                href={buildWhatsAppUrl(
                  lang === 'id'
                    ? `Halo! Saya baru saja mencoba demo "${tabs.find((x) => x.id === activeTab)?.label.id}" di website dan ingin diskusi untuk usaha saya.`
                    : `Hello! I just tried the "${tabs.find((x) => x.id === activeTab)?.label.en}" demo and would like to discuss it.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-extrabold text-maroon-600 transition hover:underline dark:text-maroon-300"
              >
                <MessageCircle className="h-4 w-4 shrink-0" />
                <span>{lang === 'id' ? 'Mau sistem seperti demo ini? Chat WhatsApp →' : 'Want something like this? Chat on WhatsApp →'}</span>
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
