import { useEffect, useRef } from 'react';
import { Download, X } from 'lucide-react';
import { ASSET_DIMENSIONS, DEVELOPER_PROFILE, type Mission } from '../data/portfolio';
import { PORTFOLIO_ASSETS } from '../data/assets';
import { buildResumeSummaryText } from '../utils/portfolioLogic';

export function MissionModal({
  mission,
  onClose,
}: {
  mission: Mission | null;
  onClose: () => void;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (mission && !dialog.open) {
      dialog.showModal();
    } else if (!mission && dialog.open) {
      dialog.close();
    }
  }, [mission]);

  return (
    <dialog
      ref={dialogRef}
      onCancel={onClose}
      onClick={(event) => {
        if (event.target === dialogRef.current) onClose();
      }}
      aria-labelledby="mission-modal-title"
      className="comic-dialog m-auto w-[min(94vw,760px)] border-2 border-[#071426] bg-[#071426] p-0 text-[#F5F5F5] comic-shadow-red"
    >
      {mission && (
        <div>
          <div className="relative aspect-[16/9] max-h-64 w-full overflow-hidden border-b-2 border-[#071426] bg-[#111318]">
            <img
              src={PORTFOLIO_ASSETS[mission.imageKey]}
              width={ASSET_DIMENSIONS[mission.imageKey].width}
              height={ASSET_DIMENSIONS[mission.imageKey].height}
              loading="lazy"
              decoding="async"
              alt={mission.imageAlt}
              className="h-full w-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#071426] via-[#071426]/20 to-transparent" />
            <button
              type="button"
              onClick={onClose}
              aria-label="Close mission briefing"
              className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center border-2 border-[#071426] bg-[#F5F5F5] text-[#071426] hover:bg-[#E62429] hover:text-[#F5F5F5] transition-colors cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
            <p className="absolute bottom-3 left-6 font-mono text-xs font-semibold tracking-[0.14em] uppercase text-[#E62429]">
              {mission.issueCode} · Briefing File
            </p>
          </div>

          <div className="p-6 sm:p-8 halftone-dark">
            <h3
              id="mission-modal-title"
              className="font-display text-4xl font-black uppercase leading-none text-[#F5F5F5]"
            >
              {mission.title}
            </h3>
            <p className="mt-2 font-mono text-xs uppercase tracking-[0.08em] text-[#5aa9e6]">
              {mission.technologies.join(' · ')}
            </p>

            <ul className="mt-6 space-y-3 text-sm leading-relaxed text-[#F5F5F5]/90 sm:text-base">
              {mission.highlights.map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-2 w-2 shrink-0 rotate-45 bg-[#E62429]"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6 border border-[#F5F5F5]/20 bg-[#111318] p-4 text-xs leading-relaxed text-[#F5F5F5]/80">
              {mission.statusNote}
            </div>

            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={onClose}
                className="min-h-[44px] border-2 border-[#071426] bg-[#E62429] px-6 py-2 font-display text-lg font-extrabold tracking-[0.08em] uppercase text-[#F5F5F5] hover:bg-[#c81c21] transition-colors cursor-pointer"
              >
                Close Briefing
              </button>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}

export function ResumeModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  const handleDownloadPlaceholder = () => {
    const content = buildResumeSummaryText();
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Ansari_Mohammed_Mhaser_Resume_Summary_Placeholder.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <dialog
      ref={dialogRef}
      onCancel={onClose}
      onClick={(event) => {
        if (event.target === dialogRef.current) onClose();
      }}
      aria-labelledby="resume-modal-title"
      className="comic-dialog m-auto w-[min(94vw,720px)] border-2 border-[#071426] bg-[#F5F5F5] p-0 text-[#071426] comic-shadow-blue"
    >
      <div className="flex items-start justify-between gap-4 border-b-2 border-[#071426] bg-[#071426] p-6 text-[#F5F5F5]">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#E62429]">
            Resume Placeholder
          </p>
          <h3
            id="resume-modal-title"
            className="mt-1 font-display text-3xl font-black uppercase leading-none sm:text-4xl"
          >
            {DEVELOPER_PROFILE.name}
          </h3>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close resume preview"
          className="inline-flex h-10 w-10 shrink-0 items-center justify-center border-2 border-[#F5F5F5]/30 text-[#F5F5F5] hover:border-[#E62429] hover:text-[#E62429] transition-colors cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <div className="max-h-[65vh] overflow-y-auto p-6 sm:p-8">
        <div className="border-2 border-[#071426] bg-[#FFFFFF] p-4 text-xs leading-relaxed text-[#071426]">
          <strong className="text-[#E62429]">Placeholder Notice:</strong> An official PDF resume file has not been supplied yet. Below is a verified plain-text summary built strictly from the details in this portfolio.
        </div>

        <pre className="mt-5 whitespace-pre-wrap border border-[#071426]/20 bg-[#FFFFFF] p-4 font-mono text-xs leading-relaxed text-[#071426]">
          {buildResumeSummaryText()}
        </pre>

        <div className="mt-6 flex flex-wrap items-center justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[44px] border-2 border-[#071426] bg-transparent px-5 py-2 font-display text-lg font-extrabold uppercase text-[#071426] hover:bg-[#071426]/10 cursor-pointer"
          >
            Close
          </button>
          <button
            type="button"
            onClick={handleDownloadPlaceholder}
            className="inline-flex min-h-[44px] items-center gap-2 border-2 border-[#071426] bg-[#E62429] px-6 py-2 font-display text-lg font-extrabold tracking-[0.06em] uppercase text-[#F5F5F5] comic-shadow-ink hover:bg-[#c81c21] transition-colors cursor-pointer"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            <span>Download Summary (.txt)</span>
          </button>
        </div>
      </div>
    </dialog>
  );
}

export function PlaceholderLinkModal({
  platform,
  onClose,
}: {
  platform: 'LinkedIn' | 'GitHub' | null;
  onClose: () => void;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (platform && !dialog.open) {
      dialog.showModal();
    } else if (!platform && dialog.open) {
      dialog.close();
    }
  }, [platform]);

  return (
    <dialog
      ref={dialogRef}
      onCancel={onClose}
      onClick={(event) => {
        if (event.target === dialogRef.current) onClose();
      }}
      aria-labelledby="placeholder-link-title"
      className="comic-dialog m-auto w-[min(92vw,460px)] border-2 border-[#071426] bg-[#111318] p-6 text-[#F5F5F5] comic-shadow-blue"
    >
      {platform && (
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#5aa9e6]">
            Placeholder Link
          </p>
          <h3
            id="placeholder-link-title"
            className="mt-1 font-display text-3xl font-black uppercase text-[#F5F5F5]"
          >
            {platform} Profile Coming Soon
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-[#F5F5F5]/80">
            No {platform} URL has been added yet to avoid placeholder or fabricated external links. In the meantime, you can reach {DEVELOPER_PROFILE.name} directly at{' '}
            <a
              href={`mailto:${DEVELOPER_PROFILE.email}`}
              className="font-mono text-[#E62429] underline"
            >
              {DEVELOPER_PROFILE.email}
            </a>
            .
          </p>
          <div className="mt-6 flex justify-end">
            <button
              type="button"
              onClick={onClose}
              className="min-h-[42px] border-2 border-[#071426] bg-[#E62429] px-5 py-2 font-display text-lg font-extrabold uppercase text-[#F5F5F5] hover:bg-[#c81c21] cursor-pointer"
            >
              Got It
            </button>
          </div>
        </div>
      )}
    </dialog>
  );
}
