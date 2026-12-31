import React, { useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2, Film, X } from 'lucide-react';
import { getYouTubeEmbedUrl } from '../data/kfpData';
import { MediaSlot } from './KfPrimitives';

/* =========================================================
   Shared 100% Opaque #1b1a18 / #0e0d0c Modal Shell
   ========================================================= */
function ModalShell({
  isOpen,
  onClose,
  title,
  maxWidth = 'max-w-2xl',
  children,
}: {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  maxWidth?: string;
  children: React.ReactNode;
}) {
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6"
    >
      {/* Opaque dark dim backdrop */}
      <div
        onClick={onClose}
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background: 'rgba(0, 0, 0, 0.84)',
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
        }}
      />

      {/* 100% Solid Opaque Isolated #1b1a18 Panel */}
      <div
        className={`kfp-modal-solid relative z-10 w-full ${maxWidth} max-h-[90vh] overflow-y-auto rounded-[18px] kfp-stage-in`}
        style={{
          boxShadow: 'inset 0 0 0 1px rgba(245,237,216,0.16), 0 36px 90px rgba(0,0,0,0.75)',
          color: '#f5edd8',
        }}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close dialog"
          className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full flex items-center justify-center transition-colors hover:bg-[#2a2825] cursor-pointer"
          style={{
            backgroundColor: '#0e0d0c',
            border: '1px solid rgba(245,237,216,0.2)',
            color: '#f5edd8',
          }}
        >
          <X className="w-4 h-4" />
        </button>
        {children}
      </div>
    </div>
  );
}

/* =========================================================
   1. Video Preview Modal
   ========================================================= */
export interface VideoModalData {
  kicker: string;
  title: string;
  subtitle: string;
  synopsis: string;
  credits: string;
  image: string;
  youtubeUrl?: string;
  slotCode?: string;
}

export function VideoModal({
  data,
  onClose,
  onEnquire,
}: {
  data: VideoModalData | null;
  onClose: () => void;
  onEnquire: (subject: string) => void;
}) {
  const embedUrl = data ? getYouTubeEmbedUrl(data.youtubeUrl) : null;

  return (
    <ModalShell
      isOpen={Boolean(data)}
      onClose={onClose}
      title={data?.title || 'Video Preview'}
      maxWidth="max-w-3xl"
    >
      {data && (
        <div>
          <div className="relative aspect-[16/9] w-full bg-[#0e0d0c] overflow-hidden">
            {embedUrl ? (
              <iframe
                src={embedUrl}
                title={data.title}
                className="w-full h-full border-0"
                allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                allowFullScreen
              />
            ) : (
              <>
                <MediaSlot
                  src={data.image}
                  alt={data.title}
                  slotCode={data.slotCode}
                  filter="sepia(0.24) brightness(0.75) contrast(1.08)"
                  className="w-full h-full"
                  fallbackTitle={data.title}
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#1b1a18] via-[#0e0d0c]/30 to-transparent"
                />
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
                  <div
                    className="w-16 h-16 rounded-full flex items-center justify-center mb-3"
                    style={{
                      backgroundColor: 'var(--acc)',
                      color: '#121110',
                    }}
                  >
                    <Film className="w-7 h-7" />
                  </div>
                  <span
                    className="font-mono-tab text-[10px] font-bold tracking-[0.2em] uppercase px-3.5 py-1.5 rounded-full text-[#f5edd8]"
                    style={{
                      backgroundColor: '#0e0d0c',
                      border: '1px solid rgba(245,237,216,0.18)',
                    }}
                  >
                    Paste YouTube URL in kfpData.ts
                  </span>
                </div>
              </>
            )}
          </div>

          <div className="kfp-modal-solid p-6 sm:p-8">
            <div
              className="font-mono-tab text-[10px] font-bold tracking-[0.2em] uppercase mb-1.5"
              style={{ color: 'var(--acc)' }}
            >
              {data.kicker}
            </div>
            <h3 className="text-2xl sm:text-3xl font-black tracking-tight text-[#f5edd8] mb-1">
              {data.title}
            </h3>
            <div className="text-sm font-medium text-[#8f887a] mb-4">
              {data.subtitle}
            </div>
            <p className="text-sm leading-relaxed text-[#cfc7b4] mb-5">
              {data.synopsis}
            </p>
            <div
              className="py-3.5 text-xs text-[#8f887a] font-mono-tab mb-6"
              style={{
                borderTop: '1px solid rgba(245,237,216,0.12)',
                borderBottom: '1px solid rgba(245,237,216,0.12)',
              }}
            >
              {data.credits}
            </div>
            <div className="flex flex-wrap items-center justify-end gap-3">
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-2.5 rounded-full text-xs font-bold tracking-[0.12em] uppercase text-[#f5edd8] hover:bg-[#2a2825] transition-colors cursor-pointer"
                style={{ border: '1px solid rgba(245,237,216,0.24)' }}
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => {
                  const subj = `Screener Request — ${data.title}`;
                  onClose();
                  onEnquire(subj);
                }}
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-xs font-bold tracking-[0.12em] uppercase transition-transform hover:-translate-y-0.5 cursor-pointer"
                style={{
                  backgroundColor: 'var(--acc)',
                  color: '#121110',
                }}
              >
                Request Private Link
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </ModalShell>
  );
}

/* =========================================================
   2. Enquiry Modal
   ========================================================= */
const ENQUIRY_TYPES = [
  'Music Video Production',
  'Commercial & Brand Campaign',
  'Feature Film / Co-Production',
  'OTT / Web Series',
  'Mythological Television',
  'Celebrity & Artist Coordination',
  'General Enquiry',
];

export function EnquiryModal({
  isOpen,
  defaultSubject,
  onClose,
  onToast,
}: {
  isOpen: boolean;
  defaultSubject: string;
  onClose: () => void;
  onToast: (msg: string) => void;
}) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [enquiryType, setEnquiryType] = useState(ENQUIRY_TYPES[0]);
  const [brief, setBrief] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setSubmitted(false);
      const lower = defaultSubject.toLowerCase();
      if (lower.includes('music')) setEnquiryType('Music Video Production');
      else if (lower.includes('ads')) setEnquiryType('Commercial & Brand Campaign');
      else if (lower.includes('ott')) setEnquiryType('OTT / Web Series');
      else if (lower.includes('tv')) setEnquiryType('Mythological Television');
      else if (lower.includes('film')) setEnquiryType('Feature Film / Co-Production');
      setBrief(defaultSubject ? `Inquiry regarding: ${defaultSubject}\n` : '');
    }
  }, [isOpen, defaultSubject]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim()) {
      onToast('Please enter your full name and email address.');
      return;
    }
    setSubmitted(true);
    onToast('Demo enquiry captured — official routing to be connected.');
  };

  const inputStyle: React.CSSProperties = {
    backgroundColor: '#0e0d0c',
    border: '1px solid rgba(245,237,216,0.16)',
    color: '#f5edd8',
  };

  return (
    <ModalShell
      isOpen={isOpen}
      onClose={onClose}
      title="Production Enquiry"
      maxWidth="max-w-xl"
    >
      <div className="kfp-modal-solid p-6 sm:p-9">
        {!submitted ? (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="pr-10 mb-4">
              <div
                className="font-mono-tab text-[10px] font-bold tracking-[0.2em] uppercase mb-1"
                style={{ color: 'var(--acc)' }}
              >
                Kishore Film Productions · Mumbai
              </div>
              <h3 className="text-2xl font-black uppercase tracking-tight text-[#f5edd8]">
                Start an Enquiry
              </h3>
              <p className="text-xs sm:text-sm text-[#cfc7b4] mt-1">
                Share your brief below. Official studio email routing will be
                connected before launch.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-mono-tab text-[10px] font-bold tracking-[0.14em] uppercase text-[#8f887a] mb-1.5">
                  Full Name *
                </label>
                <input
                  required
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Your full name"
                  className="w-full px-3.5 py-2.5 rounded-xl text-sm outline-none focus:ring-2 focus:ring-[var(--acc)] placeholder:text-[#8f887a]/70"
                  style={inputStyle}
                />
              </div>
              <div>
                <label className="block font-mono-tab text-[10px] font-bold tracking-[0.14em] uppercase text-[#8f887a] mb-1.5">
                  Email *
                </label>
                <input
                  required
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email address"
                  className="w-full px-3.5 py-2.5 rounded-xl text-sm outline-none focus:ring-2 focus:ring-[var(--acc)] placeholder:text-[#8f887a]/70"
                  style={inputStyle}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-mono-tab text-[10px] font-bold tracking-[0.14em] uppercase text-[#8f887a] mb-1.5">
                  Phone / WhatsApp
                </label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Optional contact number"
                  className="w-full px-3.5 py-2.5 rounded-xl text-sm outline-none focus:ring-2 focus:ring-[var(--acc)] placeholder:text-[#8f887a]/70"
                  style={inputStyle}
                />
              </div>
              <div>
                <label className="block font-mono-tab text-[10px] font-bold tracking-[0.14em] uppercase text-[#8f887a] mb-1.5">
                  Enquiry Type
                </label>
                <select
                  value={enquiryType}
                  onChange={(e) => setEnquiryType(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl text-sm outline-none focus:ring-2 focus:ring-[var(--acc)]"
                  style={inputStyle}
                >
                  {ENQUIRY_TYPES.map((t) => (
                    <option key={t} value={t} className="bg-[#0e0d0c] text-[#f5edd8]">
                      {t}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block font-mono-tab text-[10px] font-bold tracking-[0.14em] uppercase text-[#8f887a] mb-1.5">
                Project Brief
              </label>
              <textarea
                rows={4}
                value={brief}
                onChange={(e) => setBrief(e.target.value)}
                placeholder="Share your format, tentative dates, location, or creative vision..."
                className="w-full px-3.5 py-2.5 rounded-xl text-sm outline-none focus:ring-2 focus:ring-[var(--acc)] resize-none placeholder:text-[#8f887a]/70"
                style={inputStyle}
              />
            </div>

            <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-2.5 rounded-full text-xs font-bold tracking-[0.12em] uppercase text-[#f5edd8] hover:bg-[#2a2825] transition-colors cursor-pointer"
                style={{ border: '1px solid rgba(245,237,216,0.24)' }}
              >
                Cancel
              </button>
              <button
                type="submit"
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-xs font-bold tracking-[0.12em] uppercase transition-transform hover:-translate-y-0.5 cursor-pointer"
                style={{
                  backgroundColor: 'var(--acc)',
                  color: '#121110',
                }}
              >
                Submit Enquiry
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </form>
        ) : (
          <div className="py-8 text-center flex flex-col items-center">
            <div
              className="w-16 h-16 rounded-full flex items-center justify-center mb-4"
              style={{
                backgroundColor: 'var(--acc-soft)',
                color: 'var(--acc)',
              }}
            >
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-black uppercase tracking-tight text-[#f5edd8] mb-2">
              Demo Enquiry Received
            </h3>
            <p className="text-sm text-[#cfc7b4] max-w-md leading-relaxed mb-6">
              Thank you, <strong className="text-[#f5edd8]">{fullName}</strong>.
              Your brief for{' '}
              <strong className="text-[#f5edd8]">{enquiryType}</strong> has been
              recorded in this preview session. Official studio email &amp;
              WhatsApp routing will be connected prior to launch.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="px-7 py-3 rounded-full text-xs font-bold tracking-[0.14em] uppercase cursor-pointer"
              style={{
                backgroundColor: 'var(--acc)',
                color: '#121110',
              }}
            >
              Return to Studio
            </button>
          </div>
        )}
      </div>
    </ModalShell>
  );
}

/* =========================================================
   3. Detail Modal
   ========================================================= */
export interface DetailModalData {
  kicker: string;
  title: string;
  body: string;
  meta?: string[];
  image?: string;
}

export function DetailModal({
  data,
  onClose,
  onEnquire,
}: {
  data: DetailModalData | null;
  onClose: () => void;
  onEnquire: (subject: string) => void;
}) {
  return (
    <ModalShell
      isOpen={Boolean(data)}
      onClose={onClose}
      title={data?.title || 'Details'}
      maxWidth="max-w-xl"
    >
      {data && (
        <div>
          {data.image && (
            <div className="relative h-52 w-full bg-[#0e0d0c]">
              <MediaSlot
                src={data.image}
                alt={data.title}
                slotCode="PROFILE · FRAME"
                filter="sepia(0.24) brightness(0.76) contrast(1.08)"
                className="w-full h-full"
                fallbackTitle={data.title}
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#1b1a18] to-transparent"
              />
            </div>
          )}
          <div className="kfp-modal-solid p-6 sm:p-8">
            <div
              className="font-mono-tab text-[10px] font-bold tracking-[0.2em] uppercase mb-2"
              style={{ color: 'var(--acc)' }}
            >
              {data.kicker}
            </div>
            <h3 className="text-2xl font-black tracking-tight text-[#f5edd8] mb-3">
              {data.title}
            </h3>
            <p className="text-sm leading-relaxed text-[#cfc7b4] mb-5">
              {data.body}
            </p>
            {data.meta && data.meta.length > 0 && (
              <ul
                className="space-y-2 py-4 text-xs text-[#cfc7b4] mb-6"
                style={{
                  borderTop: '1px solid rgba(245,237,216,0.12)',
                  borderBottom: '1px solid rgba(245,237,216,0.12)',
                }}
              >
                {data.meta.map((line) => (
                  <li key={line}>· {line}</li>
                ))}
              </ul>
            )}
            <div className="flex flex-wrap items-center justify-end gap-3">
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-2.5 rounded-full text-xs font-bold tracking-[0.12em] uppercase text-[#f5edd8] hover:bg-[#2a2825] transition-colors cursor-pointer"
                style={{ border: '1px solid rgba(245,237,216,0.24)' }}
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => {
                  const subj = data.title;
                  onClose();
                  onEnquire(subj);
                }}
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-xs font-bold tracking-[0.12em] uppercase cursor-pointer"
                style={{
                  backgroundColor: 'var(--acc)',
                  color: '#121110',
                }}
              >
                Enquire
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </ModalShell>
  );
}

/* =========================================================
   Floating Toast Notification
   ========================================================= */
export function ToastBanner({ message }: { message: string | null }) {
  if (!message) return null;
  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[120] max-w-[92vw] px-5 py-3 rounded-full text-xs font-semibold tracking-wide kfp-stage-in text-center"
      style={{
        backgroundColor: '#0e0d0c',
        color: '#f5edd8',
        boxShadow: 'inset 0 0 0 1px var(--acc), 0 18px 46px rgba(0,0,0,0.68)',
      }}
    >
      {message}
    </div>
  );
}
