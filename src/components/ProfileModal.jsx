import { useEffect, useState } from 'react'
import data from '../data'

const STORAGE_KEY = 'reaphtech-profile-modal-seen'

/** First-visit welcome modal with a short profile summary. */
export default function ProfileModal() {
  const [open, setOpen] = useState(false)
  const { profileModal } = data

  // Show only once per browser. If storage is unavailable, show it every visit.
  useEffect(() => {
    let seen = false
    try {
      seen = Boolean(localStorage.getItem(STORAGE_KEY))
    } catch {
      seen = false
    }
    setOpen(!seen)
  }, [])

  const close = () => {
    setOpen(false)
    try {
      localStorage.setItem(STORAGE_KEY, '1')
    } catch {
      // Storage can be blocked in private mode; the modal still closes.
    }
  }

  useEffect(() => {
    if (!open) return
    const onKeyDown = (event) => {
      if (event.key !== 'Escape') return
      setOpen(false)
      try {
        localStorage.setItem(STORAGE_KEY, '1')
      } catch {
        // ignore
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open])

  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-canvas/80 p-5 backdrop-blur-sm"
      onClick={close}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="profile-modal-title"
        className="relative w-full max-w-md rounded-2xl border border-border bg-surface p-6 shadow-2xl sm:p-8"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          onClick={close}
          autoFocus
          aria-label="Close"
          className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-canvas text-lg leading-none text-muted transition hover:border-accent hover:text-accent-bright"
        >
          ×
        </button>

        <p className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-accent-bright">
          {profileModal.eyebrow}
        </p>
        <h2
          id="profile-modal-title"
          className="mt-3 text-2xl font-bold tracking-tight text-ink"
        >
          {profileModal.title}
        </h2>

        <dl className="mt-6 divide-y divide-border border-y border-border">
          {profileModal.details.map((detail) => (
            <div
              key={detail.label}
              className="flex items-baseline justify-between gap-4 py-3"
            >
              <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
                {detail.label}
              </dt>
              <dd className="text-right text-sm font-medium text-ink">
                {detail.value}
              </dd>
            </div>
          ))}
        </dl>

        <button
          type="button"
          onClick={close}
          className="mt-6 inline-flex w-full items-center justify-center rounded-xl bg-accent px-6 py-3 font-medium text-white transition hover:bg-accent-dark"
        >
          View my portfolio
        </button>
      </div>
    </div>
  )
}
