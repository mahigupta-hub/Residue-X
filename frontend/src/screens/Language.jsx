import { Logo } from '../components/ui'
import { useLang } from '../i18n'

const LANGS = [
  { code: 'pa', label: 'ਪੰਜਾਬੀ' },
  { code: 'hi', label: 'हिन्दी' },
  { code: 'en', label: 'English' },
]

export default function Language({ onPick }) {
  const { t, setLang } = useLang()
  return (
    <div className="relative mx-auto flex min-h-screen max-w-md flex-col overflow-hidden bg-linear-to-b from-field-dark to-field px-6 py-8 text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            'repeating-linear-gradient(115deg, rgba(255,255,255,0.05) 0 2px, transparent 2px 16px)',
        }}
      />
      <div className="relative flex min-h-[calc(100vh-4rem)] flex-col">
        <div className="rise flex items-center gap-2" style={{ '--i': 0 }}>
          <Logo size={36} />
          <span className="text-2xl font-extrabold tracking-tight">ResidueX</span>
        </div>

        <div className="rise mt-14" style={{ '--i': 1 }}>
          <h1 className="text-4xl font-extrabold leading-tight">{t('heroTitle')}</h1>
          <p className="mt-4 text-lg leading-relaxed text-white/85">{t('heroText')}</p>
        </div>

        <div className="rise mt-10" style={{ '--i': 2 }}>
          <p className="mb-3 text-lg font-bold">{t('chooseLang')}</p>
          <div className="space-y-3">
            {LANGS.map((l) => (
              <button
                key={l.code}
                onClick={() => {
                  setLang(l.code)
                  onPick()
                }}
                className="flex w-full items-center justify-between rounded-2xl bg-white px-5 py-4 text-left text-2xl font-bold text-field shadow-[0_10px_24px_-12px_rgba(0,0,0,0.6)] transition duration-150 active:scale-[0.98] active:bg-field-tint"
              >
                {l.label}
                <span aria-hidden="true" className="text-3xl text-straw">
                  ›
                </span>
              </button>
            ))}
          </div>
        </div>

        <p className="rise mt-auto pt-10 text-sm text-white/75" style={{ '--i': 3 }}>
          {t('protoNote')}
        </p>
      </div>
    </div>
  )
}