import { useEffect, useState } from 'react'
import { api } from '../api/client'
import {
  ActionBar,
  Alert,
  PrimaryButton,
  SecondaryButton,
  SimTag,
} from '../components/ui'
import { useLang } from '../i18n'

export default function Approval({ caseId, providerId, onBack, onDone }) {
  const { t, lang } = useLang()
  const [draft, setDraft] = useState(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [done, setDone] = useState(false)

  useEffect(() => {
    api
      .draftEnquiry(caseId, providerId)
      .then(setDraft)
      .catch((e) => setError(e.message))
  }, [caseId, providerId])

  async function approve() {
    setLoading(true)
    setError('')
    try {
      await api.approveEnquiry(caseId, providerId)
      setDone(true)
    } catch (e) {
      setError(e.message)
    }
    setLoading(false)
  }

  const d = draft?.drafts?.[0]

  if (done) {
    return (
      <>
        <div className="space-y-5 pb-6">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-linear-to-b from-field to-field-dark shadow-lg">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                className="draw-check"
                d="M5 12.5l4.5 4.5L19 7.5"
                stroke="white"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <h1 className="text-2xl font-extrabold">{t('sentTitle')}</h1>
          <p className="card p-4 text-lg">{t('sentBody', { name: d?.provider_name || '' })}</p>
        </div>
        <ActionBar>
          <PrimaryButton onClick={onDone}>{t('newCase')}</PrimaryButton>
        </ActionBar>
      </>
    )
  }

  return (
    <>
      <div className="space-y-5 pb-6">
        <div>
          <h1 className="text-2xl font-extrabold">{t('apTitle')}</h1>
          <p className="mt-1 text-muted">{t('apSub')}</p>
        </div>

        {!draft && !error && (
          <div className="space-y-3" aria-label={t('preparing')}>
            <div className="h-5 w-2/3 animate-pulse rounded bg-line" />
            <div className="h-28 animate-pulse rounded-2xl bg-line" />
          </div>
        )}
        {error && <Alert>{error}</Alert>}

        {d && (
          <>
            <div className="flex items-center justify-between gap-3">
              <p className="text-lg">
                {t('to')} <b>{d.provider_name}</b>
              </p>
              <SimTag />
            </div>
            <div className="rounded-3xl rounded-tl-md bg-field-tint p-4 text-lg leading-relaxed ring-1 ring-field/20">
              {d.draft}
            </div>
            <p className="text-sm text-muted">{draft.note}</p>
            {lang !== 'en' && <p className="text-sm text-muted">{t('draftEng')}</p>}
          </>
        )}
      </div>

      <ActionBar>
        <PrimaryButton onClick={approve} disabled={!d || loading} loading={loading}>
          {loading ? t('wait') : t('sendBtn')}
        </PrimaryButton>
        <SecondaryButton onClick={onBack}>{t('back')}</SecondaryButton>
      </ActionBar>
    </>
  )
}