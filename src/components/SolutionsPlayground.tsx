import React, { useState } from 'react';
import {
  Bot,
  CheckCircle2,
  Cpu,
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
    { day: 'Sen', h: 48, text: 'Rp 3,2 jt' },
    { day: 'Sel', h: 62, text: 'Rp 4,1 jt' },
    { day: 'Rab', h: 56, text: 'Rp 3,7 jt' },
    { day: 'Kam', h: 80, text: 'Rp 5,4 jt' },
    { day: 'Jum', h: 95, text: 'Rp 6,9 jt' },
    { day: 'Sab', h: 74, text: 'Rp 4,9 jt' },
  ];

  // 2. Mobile
  const [phoneTab, setPhoneTab] = useState<'beranda' | 'tugas'>('beranda');
  const [notifVisible, setNotifVisible] = useState(false);

  // 3. AI Agent
  const [aiInput, setAiInput] = useState('');
  const [chats, setChats] = useState<{ from: 'user' | 'ai'; text: string }[]>([
    {
      from: 'user',
      text: lang === 'id' ? 'Halo, bisa bantu buatkan website & kasir?' : 'Hi, can you build a website & POS?',
    },
    {
      from: 'ai',
      text:
        lang === 'id'
          ? 'Bisa! Estimasi selesai 2–4 minggu dan langsung dibimbing sampai lancar. Mau saya sambungkan ke tim kami di WhatsApp?'
          : 'Yes! Delivery takes 2–4 weeks including full training. Would you like to connect on WhatsApp?',
    },
  ]);

  // 4. POS Business
  const menu = [
    { id: 'a', name: 'Kopi Susu', price: 18000 },
    { id: 'b', name: 'Roti Bakar', price: 22000 },
    { id: 'c', name: 'Paket Hemat', price: 35000 },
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
    { id: 'website', label: { id: 'Website & Toko', en: 'Website & Store' }, icon: <Globe className="h-4 w-4" /> },
    { id: 'ai', label: { id: 'AI Agent', en: 'AI Agent' }, icon: <Bot className="h-4 w-4" /> },
    { id: 'mobile', label: { id: 'Aplikasi HP', en: 'Mobile App' }, icon: <Smartphone className="h-4 w-4" /> },
    { id: 'business', label: { id: 'Kasir & Stok', en: 'POS & Stock' }, icon: <Store className="h-4 w-4" /> },
    { id: 'infra', label: { id: 'Jaringan & Server', en: 'Network & Server' }, icon: <Network className="h-4 w-4" /> },
    { id: 'iot', label: { id: 'Alat Pintar IoT', en: 'Smart IoT' }, icon: <Cpu className="h-4 w-4" /> },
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
      className="border-b border-slate-200/80 bg-white py-14 sm:py-20 dark:border-slate-800/80 dark:bg-slate-950"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <span className="text-xs font-extrabold uppercase tracking-widest text-blue-600 dark:text-blue-400">
            {lang === 'id' ? 'SIMULASI INTERAKTIF' : 'INTERACTIVE DEMOS'}
          </span>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
            {lang === 'id' ? 'Coba Sendiri Cara Kerjanya' : 'See & Test How Everything Works'}
          </h2>
          <p className="mt-2 text-sm text-slate-600 sm:text-base dark:text-slate-300">
            {lang === 'id'
              ? 'Pilih salah satu bidang di bawah lalu klik tombolnya untuk melihat simulasi nyata yang mudah dipahami.'
              : 'Select any solution below and interact with a simple live preview.'}
          </p>
        </div>

        {/* Responsive Scrollable Tabs on Mobile, Grid on Desktop */}
        <div className="no-scrollbar mt-6 flex gap-2 overflow-x-auto pb-2 sm:grid sm:grid-cols-3 lg:grid-cols-6 sm:overflow-visible sm:pb-0">
          {tabs.map((t) => {
            const active = activeTab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => onChangeTab(t.id)}
                className={`flex shrink-0 items-center justify-center gap-2 rounded-2xl border px-4 py-3 text-xs font-bold transition sm:px-3 ${
                  active
                    ? 'border-blue-600 bg-blue-600 text-white shadow-md shadow-blue-600/20'
                    : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-white dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200'
                }`}
              >
                {t.icon}
                <span>{t.label[lang]}</span>
              </button>
            );
          })}
        </div>

        {/* Clean Demo Stage */}
        <div className="mt-5 rounded-3xl border border-slate-200 bg-slate-50 p-5 sm:p-8 dark:border-slate-800 dark:bg-slate-900">
          {activeTab === 'website' && (
            <div className="grid items-center gap-6 md:grid-cols-12">
              <div className="space-y-4 md:col-span-5">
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
                    className={`rounded-xl px-4 py-2.5 text-xs font-bold ${
                      webView === 'dashboard'
                        ? 'bg-slate-900 text-white dark:bg-blue-600'
                        : 'border border-slate-200 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200'
                    }`}
                  >
                    {lang === 'id' ? 'Lihat Laporan Omzet' : 'Sales Dashboard'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setWebView('store')}
                    className={`rounded-xl px-4 py-2.5 text-xs font-bold ${
                      webView === 'store'
                        ? 'bg-slate-900 text-white dark:bg-blue-600'
                        : 'border border-slate-200 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200'
                    }`}
                  >
                    {lang === 'id' ? 'Lihat Tampilan Toko' : 'Storefront'}
                  </button>
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 md:col-span-7 dark:border-slate-800 dark:bg-slate-950">
                {webView === 'dashboard' ? (
                  <div>
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="text-xs text-slate-500">
                          {lang === 'id' ? 'Ketuk batang hari untuk cek omzet:' : 'Tap any day bar:'}
                        </div>
                        <div className="mt-0.5 text-xl font-extrabold text-slate-900 dark:text-white">
                          {dailyData[dayIdx].day}: {dailyData[dayIdx].text}
                        </div>
                      </div>
                      <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300">
                        +18%
                      </span>
                    </div>
                    <div className="mt-5 flex h-32 items-end gap-2 sm:gap-3">
                      {dailyData.map((d, idx) => (
                        <button
                          key={d.day}
                          type="button"
                          onClick={() => setDayIdx(idx)}
                          className="flex flex-1 flex-col items-center gap-1.5"
                        >
                          <div className="flex h-24 w-full items-end">
                            <div
                              style={{ height: `${d.h}%` }}
                              className={`w-full rounded-t-xl transition-all ${
                                dayIdx === idx
                                  ? 'bg-blue-600'
                                  : 'bg-slate-200 hover:bg-blue-300 dark:bg-slate-800'
                              }`}
                            />
                          </div>
                          <span className="text-xs font-bold text-slate-500">{d.day}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="grid gap-3 sm:grid-cols-2">
                    {[
                      { name: 'Produk Unggulan A', price: 'Rp 150.000', tag: 'Stok Tersedia' },
                      { name: 'Paket Layanan B', price: 'Rp 450.000', tag: 'Terlaris' },
                    ].map((p) => (
                      <div key={p.name} className="rounded-xl border border-slate-200 p-4 dark:border-slate-800">
                        <span className="rounded bg-blue-50 px-2 py-0.5 text-[11px] font-bold text-blue-700 dark:bg-blue-950 dark:text-blue-300">
                          {p.tag}
                        </span>
                        <div className="mt-2 text-sm font-bold">{p.name}</div>
                        <div className="mt-1 text-base font-extrabold text-blue-600">{p.price}</div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {activeTab === 'ai' && (
            <div className="grid items-center gap-6 md:grid-cols-12">
              <div className="space-y-4 md:col-span-5">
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
                      className="rounded-xl border border-blue-200 bg-white px-3.5 py-2 text-xs font-bold text-blue-700 hover:bg-blue-50 dark:border-blue-500/30 dark:bg-slate-950 dark:text-blue-300"
                    >
                      “{q}”
                    </button>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-4 md:col-span-7 dark:border-slate-800 dark:bg-slate-950">
                <div className="space-y-2.5 max-h-56 overflow-y-auto">
                  {chats.map((c, idx) => (
                    <div key={idx} className={`flex ${c.from === 'user' ? 'justify-end' : 'justify-start'}`}>
                      <div
                        className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                          c.from === 'user'
                            ? 'bg-blue-600 text-white'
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
                    className="min-w-0 flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                  />
                  <button
                    type="submit"
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2.5 text-xs font-bold text-white hover:bg-blue-700"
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
              <div className="space-y-4 md:col-span-6">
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
                  className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-xs font-bold text-white hover:bg-blue-700"
                >
                  <Zap className="h-4 w-4" />
                  <span>{lang === 'id' ? 'Coba Munculkan Notifikasi HP' : 'Trigger Mobile Alert'}</span>
                </button>
              </div>

              <div className="flex justify-center md:col-span-6">
                <div className="w-full max-w-[300px] rounded-[1.8rem] border-4 border-slate-800 bg-white p-4 shadow-lg dark:border-slate-700 dark:bg-slate-950">
                  {notifVisible && (
                    <div className="mb-3 rounded-xl bg-emerald-600 px-3 py-2 text-xs font-bold text-white">
                      🔔 Pesanan baru #104 masuk & dibayar!
                    </div>
                  )}
                  <div className="flex gap-2 rounded-xl bg-slate-100 p-1 dark:bg-slate-900">
                    {(['beranda', 'tugas'] as const).map((t) => (
                      <button
                        key={t}
                        type="button"
                        onClick={() => setPhoneTab(t)}
                        className={`flex-1 rounded-lg py-2 text-xs font-bold capitalize ${
                          phoneTab === t ? 'bg-white text-blue-600 shadow-sm dark:bg-slate-800 dark:text-blue-400' : 'text-slate-500'
                        }`}
                      >
                        {t === 'beranda' ? (lang === 'id' ? 'Ringkasan' : 'Summary') : lang === 'id' ? 'Daftar Tugas' : 'Tasks'}
                      </button>
                    ))}
                  </div>
                  <div className="mt-4">
                    {phoneTab === 'beranda' ? (
                      <div className="rounded-2xl bg-blue-600 p-4 text-white">
                        <div className="text-xs text-blue-100">{lang === 'id' ? 'Transaksi Hari Ini' : 'Today Activity'}</div>
                        <div className="mt-1 text-2xl font-extrabold">28 Selesai</div>
                        <div className="mt-2 text-xs text-blue-100">Sinkron otomatis ke kantor ✓</div>
                      </div>
                    ) : (
                      <div className="space-y-2 text-xs">
                        {['Kirim Order Cabang Timur', 'Cek Stok Gudang'].map((job) => (
                          <div key={job} className="flex items-center justify-between rounded-xl border border-slate-200 p-3 dark:border-slate-800">
                            <span className="font-bold">{job}</span>
                            <span className="text-emerald-600 font-bold">✓</span>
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
              <div className="space-y-2.5 md:col-span-6">
                <h3 className="mb-3 text-lg font-extrabold text-slate-900 dark:text-white">
                  {lang === 'id' ? 'Kasir Cepat Tanpa Salah Hitung' : 'Fast Error-Free Cashier'}
                </h3>
                {menu.map((item) => (
                  <div key={item.id} className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-3.5 dark:border-slate-800 dark:bg-slate-950">
                    <div>
                      <div className="text-sm font-bold">{item.name}</div>
                      <div className="text-xs text-slate-500">Rp {item.price.toLocaleString('id-ID')}</div>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <button
                        type="button"
                        onClick={() => {
                          setPrinted(false);
                          setCart((c) => ({ ...c, [item.id]: Math.max(0, (c[item.id] || 0) - 1) }));
                        }}
                        className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 dark:border-slate-700"
                      >
                        <Minus className="h-4 w-4" />
                      </button>
                      <span className="w-5 text-center text-sm font-extrabold">{cart[item.id] || 0}</span>
                      <button
                        type="button"
                        onClick={() => {
                          setPrinted(false);
                          setCart((c) => ({ ...c, [item.id]: (c[item.id] || 0) + 1 }));
                        }}
                        className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-600 text-white"
                      >
                        <Plus className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 md:col-span-6 dark:border-slate-800 dark:bg-slate-950">
                <div>
                  <div className="border-b border-dashed border-slate-200 pb-3 text-sm font-extrabold dark:border-slate-800">
                    {lang === 'id' ? 'Ringkasan Struk Kasir' : 'Receipt Preview'}
                  </div>
                  <div className="my-4 space-y-2 text-sm text-slate-600 dark:text-slate-300">
                    {menu.map((m) =>
                      (cart[m.id] || 0) > 0 ? (
                        <div key={m.id} className="flex justify-between">
                          <span>
                            {m.name} x{cart[m.id]}
                          </span>
                          <span className="font-bold">Rp {(m.price * cart[m.id]).toLocaleString('id-ID')}</span>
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
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-3 text-xs font-bold text-white disabled:opacity-40"
                    >
                      <Printer className="h-4 w-4" />
                      <span>{printed ? (lang === 'id' ? 'Struk Tercetak ✓' : 'Printed ✓') : lang === 'id' ? 'Bayar & Cetak Struk' : 'Pay & Print'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setCart({ a: 1, b: 0, c: 0 });
                        setPrinted(false);
                      }}
                      aria-label="Reset cart"
                      className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 dark:border-slate-700"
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
              <div className="space-y-4 md:col-span-6">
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
                  className={`rounded-xl px-5 py-3 text-xs font-bold text-white ${
                    backupActive ? 'bg-emerald-600 hover:bg-emerald-700' : 'bg-rose-600 hover:bg-rose-700'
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
              <div className="space-y-3 rounded-2xl border border-slate-200 bg-white p-5 md:col-span-6 dark:border-slate-800 dark:bg-slate-950">
                <div className="flex items-center justify-between rounded-xl bg-slate-50 p-3.5 text-sm dark:bg-slate-900">
                  <span className="font-bold">Jalur Internet</span>
                  <span className="font-bold text-emerald-600">
                    {backupActive ? 'Otomatis Pindah ke Jalur Cadangan ✓' : 'Jalur Utama Lancar ✓'}
                  </span>
                </div>
                <div className="flex items-center justify-between rounded-xl bg-slate-50 p-3.5 text-sm dark:bg-slate-900">
                  <span className="font-bold">Kasir, Website & Data</span>
                  <span className="inline-flex items-center gap-1 font-bold text-emerald-600">
                    <CheckCircle2 className="h-4 w-4" /> Tetap Online & Aman
                  </span>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'iot' && (
            <div className="grid items-center gap-6 md:grid-cols-12">
              <div className="space-y-3 md:col-span-6">
                <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">
                  {lang === 'id' ? 'Alat Pintar Bekerja Sendiri & Terpantau dari HP' : 'Smart Devices Work Automatically & Report to Phone'}
                </h3>
                <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {lang === 'id'
                    ? 'Geser slider kelembaban tanah di samping. Saat tanah kering (< 45%), pompa penyiram menyala otomatis.'
                    : 'Slide soil moisture on the right. Below 45%, the irrigation pump turns on automatically.'}
                </p>
              </div>
              <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 md:col-span-6 dark:border-slate-800 dark:bg-slate-950">
                <div>
                  <div className="flex justify-between text-sm font-bold">
                    <span>{lang === 'id' ? 'Kelembaban Tanah' : 'Soil Moisture'}</span>
                    <span className={pumpOn ? 'text-blue-600' : 'text-emerald-600'}>{moisture}%</span>
                  </div>
                  <input
                    type="range"
                    min={15}
                    max={85}
                    value={moisture}
                    onChange={(e) => setMoisture(Number(e.target.value))}
                    className="mt-2 h-2 w-full accent-blue-600"
                  />
                </div>
                <div className={`rounded-xl p-4 text-sm font-bold ${pumpOn ? 'bg-blue-50 text-blue-700 dark:bg-blue-950/50 dark:text-blue-300' : 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300'}`}>
                  {pumpOn
                    ? lang === 'id'
                      ? '💧 Pompa Air MENYALA Otomatis (Tanah kering)'
                      : '💧 Water Pump ON Automatically'
                    : lang === 'id'
                      ? '✓ Kelembaban Cukup — Pompa Siaga'
                      : '✓ Moisture Healthy — Pump Standby'}
                </div>
              </div>
            </div>
          )}

          <div className="mt-6 flex justify-end border-t border-slate-200/80 pt-4 dark:border-slate-800">
            <a
              href={buildWhatsAppUrl(
                lang === 'id'
                  ? `Halo! Saya baru saja mencoba demo "${tabs.find((x) => x.id === activeTab)?.label.id}" di website dan ingin diskusi untuk usaha saya.`
                  : `Hello! I just tried the "${tabs.find((x) => x.id === activeTab)?.label.en}" demo and would like to discuss it.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs font-extrabold text-emerald-600 hover:underline dark:text-emerald-400"
            >
              <MessageCircle className="h-4 w-4" />
              <span>{lang === 'id' ? 'Mau sistem seperti demo ini? Chat WhatsApp →' : 'Want something like this? Chat on WhatsApp →'}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
