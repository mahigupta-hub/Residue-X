import { useEffect, useState } from 'react'
import {
  ActionBar,
  CountUp,
  Disclosure,
  PrimaryButton,
  SimTag,
} from '../components/ui'
import { useLang } from '../i18n'

const rupee = (n) => '₹' + Math.abs(Math.round(n)).toLocaleString('en-IN')

function Dots({ level }) {
  const n = { low: 1, medium: 2, high: 3 }[level] || 0
  return (
    <span className="inline-flex gap-0.5" aria-hidden="true">
      {[1, 2, 3].map((i) => (
        <span
          key={i}
          className={'h-2 w-2 rounded-full ' + (i <= n ? 'bg-field' : 'bg-line')}
        />
      ))}
    </span>
  )
}

function RangeBar({ o }) {
  const { t } = useLang()
  const [ready, setReady] = useState(false)
  useEffect(() => {
    const id = setTimeout(() => setReady(true), 300)
    return () => clearTimeout(id)
  }, [])
  const span = o.high - o.low
  const pos =
    span === 0 ? 50 : Math.min(100, Math.max(0, ((o.base - o.low) / span) * 100))
  return (
    <div className="mt-4">
      <div className="relative h-2.5 rounded-full bg-linear-to-r from-cost/40 to-field/40">
        <span
          className="absolute top-1/2 h-6 w-6 -translate-x-1/2 -translate-y-1/2 rounded-full border-4 border-white bg-ink shadow-md transition-[left] duration-700 ease-out"
          style={{ left: (ready ? pos : 0) + '%' }}
        />
      </div>
      <div className="mt-2 flex justify-between text-sm text-muted">
        <span>
          {t('worst')}
          <br />
          <b className="text-ink">{rupee(o.low)}</b>
        </span>
        <span className="text-right">
          {t('best')}
          <br />
          <b className="text-ink">{rupee(o.high)}</b>
        </span>
      </div>
    </div>
  )
}

function AvailableCard({ opt }) {
  const { t } = useLang()
  const o = opt.net_outcome
  const cost = o && o.base < 0
  return (
    <article className="card p-5">
      <div className="flex items-start justify-between gap-3">
        <h2 className="text-xl font-extrabold leading-tight">{t(opt.pathway)}</h2>
        <SimTag />
      </div>
      <p className="mt-1 text-muted">{t(opt.pathway + '_b')}</p>

      {o ? (
        <>
          <p className="mt-4 text-muted">{cost ? t('youPay') : t('youEarn')}</p>
          <p
            className={
              'text-5xl font-extrabold tracking-tight ' + (cost ? 'text-cost' : 'text-field')
            }
          >
            <CountUp to={Math.abs(o.base)} format={(n) => rupee(n)} />
          </p>
          <RangeBar o={o} />
        </>
      ) : (
        <p className="mt-4 text-xl font-bold text-cost">{t('quoteReq')}</p>
      )}

      <dl className="mt-5 grid grid-cols-3 divide-x divide-line rounded-2xl bg-ground py-3 text-center">
        <div>
          <dt className="text-sm text-muted">{t('time')}</dt>
          <dd className="font-bold">{t('daysVal', { n: opt.time_days })}</dd>
        </div>
        <div>
          <dt className="text-sm text-muted">{t('effort')}</dt>
          <dd className="font-bold">{t('lvl_' + opt.effort)}</dd>
        </div>
        <div>
          <dt className="text-sm text-muted">{t('conf')}</dt>
          <dd className="flex items-center justify-center gap-1.5 font-bold">
            {opt.confidence ? (
              <>
                <Dots level={opt.confidence} />
                {t('lvl_' + opt.confidence)}
              </>
            ) : (
              '-'
            )}
          </dd>
        </div>
      </dl>

      {opt.assumptions?.length > 0 && (
        <Disclosure
          className="mt-4"
          head={<span className="font-semibold text-field">{t('howWorked')}</span>}
        >
          <ul className="mt-2 list-disc space-y-1.5 pl-5 pb-1 text-sm text-muted">
            {opt.assumptions.map((a, i) => (
              <li key={i}>{a}</li>
            ))}
          </ul>
          {opt.quotes_used?.length > 0 && (
            <p className="mt-2 text-sm text-muted">
              {t('basedOn', { x: opt.quotes_used.join(', ') })}
            </p>
          )}
        </Disclosure>
      )}
    </article>
  )
}

export default function Options({ data, caseData, onBack, onProviders }) {
  const { t, tOr, lang } = useLang()
  const available = data.options
    .filter((o) => o.available)
    .sort(
      (a, b) =>
        (b.net_outcome?.base ?? -Infinity) - (a.net_outcome?.base ?? -Infinity),
    )
  const blocked = data.options.filter((o) => !o.available)

  const summary = [
    t('tonnesVal', { n: caseData.quantity_tonnes }),
    tOr('v_' + caseData.village, caseData.village),
    t('daysVal', { n: caseData.deadline_days }),
  ].join(', ')

  return (
    <>
      <div className="space-y-5 pb-6">
        <div>
          <h1 className="text-2xl font-extrabold">{t('opTitle')}</h1>
          <p className="mt-1 text-muted">{summary}</p>
          <p className="mt-2 font-semibold">
            {t(available.length === 1 ? 'waysOne' : 'waysMany', {
              n: available.length,
              total: data.options.length,
            })}
          </p>
        </div>

        {available.map((o, i) => (
          <div key={o.pathway} className="rise" style={{ '--i': i }}>
            <AvailableCard opt={o} />
          </div>
        ))}

        {blocked.length > 0 && (
          <section className="rise card" style={{ '--i': available.length }}>
            <h2 className="px-4 pt-4 text-lg font-extrabold">{t('notPossible')}</h2>
            <ul className="mt-2 divide-y divide-line">
              {blocked.map((o) => (
                <li key={o.pathway} className="px-4 py-3">
                  <Disclosure
                    head={
                      <>
                        <span className="block font-bold">{t(o.pathway)}</span>
                        <span className="block text-sm text-muted">
                          {o.reasons?.[0] || ''}
                        </span>
                      </>
                    }
                  >
                    {o.reasons?.length > 1 && (
                      <ul className="mt-2 list-disc space-y-1 pl-5 pb-1 text-sm text-muted">
                        {o.reasons.slice(1).map((r, i) => (
                          <li key={i}>{r}</li>
                        ))}
                      </ul>
                    )}
                  </Disclosure>
                </li>
              ))}
            </ul>
          </section>
        )}

        {lang !== 'en' && <p className="text-sm text-muted">{t('engNote')}</p>}
        <p className="text-sm text-muted">{data.disclaimer}</p>
      </div>

      <ActionBar>
        <PrimaryButton onClick={onProviders}>{t('seeProviders')}</PrimaryButton>
        <button
          onClick={onBack}
          className="w-full py-2 font-semibold text-muted transition active:scale-95"
        >
          {t('startAgain')}
        </button>
      </ActionBar>
    </>
  )
}