import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  MessageCircle,
  Play,
  QrCode,
  Sparkles,
  Wifi,
  X,
} from 'lucide-react';
import { buildWhatsAppUrl } from '../config/site';
import { Lang, PortfolioProject } from '../types';

interface ProjectDemoModalProps {
  project: PortfolioProject | null;
  lang: Lang;
  onClose: () => void;
}

export const ProjectDemoModal: React.FC<ProjectDemoModalProps> = ({
  project,
  lang,
  onClose,
}) => {
  const [rfidDone, setRfidDone] = useState(false);
  const [gateOpen, setGateOpen] = useState(false);
  const [failover, setFailover] = useState(false);
  const [aiStep, setAiStep] = useState(0);
  const [gpsDone, setGpsDone] = useState(false);
  const [orderDone, setOrderDone] = useState(false);

  useEffect(() => {
    setRfidDone(false);
    setGateOpen(false);
    setFailover(false);
    setAiStep(0);
    setGpsDone(false);
    setOrderDone(false);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const waMsg =
    lang === 'id'
      ? `Halo! Saya tertarik berkonsultasi untuk membuat sistem seperti "${project.title.id}".`
      : `Hello! I would like to discuss building a system like "${project.title.en}".`;

  const renderSandbox = () => {
    switch (project.simType) {
      case 'pos_pesantren':
        return (
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-900">
            <div className="text-xs font-bold leading-relaxed text-slate-600 dark:text-slate-300">
              {rfidDone
                ? lang === 'id'
                  ? '✓ Kartu Terbaca • Struk Tercetak • Notif WhatsApp Terkirim!'
                  : '✓ Card Read • Receipt Printed • WhatsApp Alert Sent!'
                : lang === 'id'
                  ? 'Tempel kartu RFID atau scan QRIS untuk uji transaksi otomatis.'
                  : 'Tap an RFID card or scan QRIS to test instant checkout.'}
            </div>
            <button
              type="button"
              onClick={() => setRfidDone(!rfidDone)}
              className="mt-3 inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-maroon-600 px-4 py-2 text-xs font-bold text-white shadow-sm transition-all duration-200 hover:bg-maroon-700 active:scale-[0.98]"
            >
              <Play className="h-3.5 w-3.5" />
              <span>
                {rfidDone
                  ? lang === 'id'
                    ? 'Ulangi Simulasi'
                    : 'Reset Simulation'
                  : lang === 'id'
                    ? 'Simulasikan Tap Kartu / QRIS'
                    : 'Simulate Card Tap / QRIS'}
              </span>
            </button>
          </div>
        );

      case 'iot_parking':
        return (
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-900">
            <div className="text-xs font-bold leading-relaxed text-slate-700 dark:text-slate-200">
              {gateOpen
                ? lang === 'id'
                  ? '✓ Tiket QR Valid — Palang Terbuka Otomatis! (14 Slot Kosong)'
                  : '✓ Valid QR Ticket — Gate Opened Automatically! (14 Bays Free)'
                : lang === 'id'
                  ? 'Pintu Masuk Parkir Siaga (15 Slot Kosong)'
                  : 'Parking Entry Gate Ready (15 Bays Free)'}
            </div>
            <button
              type="button"
              onClick={() => setGateOpen(!gateOpen)}
              className="mt-3 inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-maroon-600 px-4 py-2 text-xs font-bold text-white shadow-sm transition-all duration-200 hover:bg-maroon-700 active:scale-[0.98]"
            >
              <QrCode className="h-4 w-4" />
              <span>
                {gateOpen
                  ? lang === 'id'
                    ? 'Tutup Palang'
                    : 'Close Gate'
                  : lang === 'id'
                    ? 'Scan Tiket QR Masuk'
                    : 'Scan Entry QR Ticket'}
              </span>
            </button>
          </div>
        );

      case 'network':
        return (
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-start gap-2 text-xs font-bold leading-relaxed text-emerald-600 dark:text-emerald-400">
              <Wifi className="mt-0.5 h-4 w-4 shrink-0" />
              <span>
                {failover
                  ? lang === 'id'
                    ? 'ISP Utama Gangguan → Otomatis Pindah ke ISP Cadangan (< 2 detik)!'
                    : 'Primary ISP Outage → Auto-Switched to Backup ISP (< 2 seconds)!'
                  : lang === 'id'
                    ? 'Semua Cabang Online Normal + Backup Server Harian Aktif'
                    : 'All Branches Online + Daily Cloud Backups Active'}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setFailover(!failover)}
              className="mt-3 min-h-[42px] rounded-xl bg-maroon-600 px-4 py-2 text-xs font-bold text-white shadow-sm transition-all duration-200 hover:bg-maroon-700 active:scale-[0.98]"
            >
              {failover
                ? lang === 'id'
                  ? 'Pulihkan ISP Utama'
                  : 'Restore Primary ISP'
                : lang === 'id'
                  ? 'Uji Internet Utama Putus'
                  : 'Test Primary ISP Failover'}
            </button>
          </div>
        );

      case 'ai': {
        const samples =
          lang === 'id'
            ? [
                { q: 'Apakah stok barang masih ada & berapa harganya?', a: 'Stok tersedia 24 unit! Harga paket Rp 150.000. Mau saya catatkan pesanannya?' },
                { q: 'Bisa jadwalkan kunjungan teknisi besok pagi?', a: 'Bisa! Jadwal besok jam 09:30 sudah dicatat dan diteruskan ke admin.' },
              ]
            : [
                { q: 'Is this item in stock and what is the price?', a: '24 units are ready! Package price is IDR 150,000. Should I log your order?' },
                { q: 'Can we book a technician visit tomorrow morning?', a: 'Sure! Tomorrow 09:30 AM slot has been logged and sent to our team.' },
              ];
        const s = samples[aiStep % samples.length];
        return (
          <div className="space-y-2 rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-900">
            <div className="rounded-xl bg-maroon-600 px-3 py-2 text-xs leading-relaxed text-white">
              {lang === 'id' ? 'Pelanggan' : 'Customer'}: “{s.q}”
            </div>
            <div className="rounded-xl bg-white px-3 py-2 text-xs leading-relaxed text-slate-800 dark:bg-slate-950 dark:text-slate-200">
              AI Agent: {s.a}
            </div>
            <button
              type="button"
              onClick={() => setAiStep((x) => x + 1)}
              className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl bg-maroon-600 px-4 py-2 text-xs font-bold text-white shadow-sm transition-all duration-200 hover:bg-maroon-700 active:scale-[0.98]"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>{lang === 'id' ? 'Coba Contoh Chat Lain' : 'Try Another Prompt'}</span>
            </button>
          </div>
        );
      }

      case 'mobile':
        return (
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-900">
            <div className="text-xs font-bold leading-relaxed">
              {gpsDone
                ? lang === 'id'
                  ? '✓ Lokasi GPS Sesuai & Foto Bukti Pekerjaan Terkirim!'
                  : '✓ GPS Location Verified & Work Photo Uploaded!'
                : lang === 'id'
                  ? 'Siap lapor kehadiran & hasil kerja di lokasi.'
                  : 'Ready to submit verified check-in & field proof.'}
            </div>
            <button
              type="button"
              onClick={() => setGpsDone(!gpsDone)}
              className="mt-3 min-h-[42px] rounded-xl bg-maroon-600 px-4 py-2 text-xs font-bold text-white shadow-sm transition-all duration-200 hover:bg-maroon-700 active:scale-[0.98]"
            >
              {gpsDone
                ? lang === 'id'
                  ? 'Reset Simulasi'
                  : 'Reset Simulation'
                : lang === 'id'
                  ? 'Simulasikan Absen GPS + Foto'
                  : 'Simulate GPS Check-in + Photo'}
            </button>
          </div>
        );

      default:
        return (
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-900">
            <div className="text-xs font-bold leading-relaxed">
              {orderDone
                ? lang === 'id'
                  ? '✓ Pesanan Diproses — Invoice PDF & Stok Terupdate Otomatis!'
                  : '✓ Order Processed — PDF Invoice & Stock Updated!'
                : lang === 'id'
                  ? 'Keranjang order mitra siap dikirim (10 karton).'
                  : 'Partner wholesale cart ready to submit (10 cartons).'}
            </div>
            <button
              type="button"
              onClick={() => setOrderDone(!orderDone)}
              className="mt-3 min-h-[42px] rounded-xl bg-maroon-600 px-4 py-2 text-xs font-bold text-white shadow-sm transition-all duration-200 hover:bg-maroon-700 active:scale-[0.98]"
            >
              {orderDone
                ? lang === 'id'
                  ? 'Ulangi Simulasi'
                  : 'Reset Simulation'
                : lang === 'id'
                  ? 'Buat Order & Invoice Otomatis'
                  : 'Generate Order & PDF Invoice'}
            </button>
          </div>
        );
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-slate-950/60 p-0 backdrop-blur-sm sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      onClick={onClose}
    >
      <div
        className="animate-modal-in max-h-[90dvh] w-full max-w-xl overflow-y-auto rounded-t-3xl border border-slate-200 border-t-4 border-t-maroon-600 bg-white p-5 shadow-2xl sm:rounded-3xl sm:p-6 dark:border-slate-800 dark:border-t-maroon-500 dark:bg-slate-950"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3 border-b border-slate-100 pb-4 dark:border-slate-800">
          <div>
            <span className="rounded-lg bg-maroon-50 px-2.5 py-1 text-xs font-bold text-maroon-600 dark:bg-maroon-950/60 dark:text-maroon-200">
              {project.categoryLabel[lang]}
            </span>
            <h3 id="modal-title" className="mt-2 text-lg font-extrabold text-slate-900 sm:text-xl dark:text-white">
              {project.title[lang]}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-200 text-slate-500 transition hover:bg-slate-50 active:scale-95 dark:border-slate-800 dark:hover:bg-slate-900"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-5 space-y-4">
          {renderSandbox()}

          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 p-4 dark:border-slate-800">
              <div className="text-xs font-extrabold text-maroon-600 dark:text-maroon-300">
                {lang === 'id' ? 'Kendala Awal' : 'Problem'}
              </div>
              <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                {project.problem[lang]}
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 p-4 dark:border-slate-800">
              <div className="text-xs font-extrabold text-slate-900 dark:text-white">
                {lang === 'id' ? 'Solusi Dibuat' : 'Solution'}
              </div>
              <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                {project.solution[lang]}
              </p>
            </div>
          </div>

          <div className="space-y-2">
            {project.impact.map((imp) => (
              <div
                key={imp.id}
                className="flex items-start gap-2 rounded-xl bg-emerald-50/80 px-3.5 py-2.5 text-xs font-bold text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                <span>{imp[lang]}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-6 flex flex-col-reverse gap-2.5 border-t border-slate-100 pt-4 sm:flex-row sm:justify-end dark:border-slate-800">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[44px] rounded-xl border border-slate-200 px-4 py-2.5 text-xs font-bold text-slate-600 transition hover:bg-slate-50 active:scale-[0.98] dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-900"
          >
            {lang === 'id' ? 'Tutup' : 'Close'}
          </button>
          <a
            href={buildWhatsAppUrl(waMsg)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-maroon inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-xs font-bold"
          >
            <MessageCircle className="h-4 w-4 shrink-0" />
            <span>{lang === 'id' ? 'Mau Sistem Seperti Ini? Chat WA' : 'Build Similar on WhatsApp'}</span>
          </a>
        </div>
      </div>
    </div>
  );
};
