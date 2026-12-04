import { useState } from 'react'
import { ActionBar, Alert, PrimaryButton, Toggle } from '../components/ui'
import { useLang } from '../i18n'

const VILLAGES = ['Sangrur', 'Sunam', 'Dhuri', 'Bhawanigarh']

const PERSONAS = {
  A: { quantity: 5, village: 'Sangrur', days: 7, baler: false, tractor: false, pool: [] },
  B: { quantity: 25, village: 'Sangrur', days: 20, baler: true, tractor: true, pool: [] },
  C: {
    quantity: 4,
    village: 'Sunam',
    days: 20,
    baler: false,
    tractor: false,
    pool: [
      { village: 'Sunam', quantity_tonnes: 5 },
      { village: 'Dhuri', quantity_tonnes: 6 },
      { village: 'Sangrur', quantity_tonnes: 5 },
    ],
  },
}

function NumberField({ label, unit, value, onChange }) {
  const set = (n) => onChange(Math.max(1, n))
  const btn =
    'h-14 w-14 shrink-0 text-3xl font-bold text-field transition active:scale-90 active:bg-field-tint'
  return (
    <div>
      <p className="mb-1.5 font-semibold">{label}</p>
      <div className="flex items-center rounded-2xl border-2 border-line bg-white transition-colors focus-within:border-field">
        <button
          type="button"
          aria-label={'- ' + label}
          onClick={() => set(Number(value) - 1)}
          className={btn + ' rounded-l-2xl'}
        >
          −
        </button>
        <div className="flex flex-1 items-baseline justify-center gap-1.5">
          <input
            inputMode="numeric"
            value={value}
            onChange={(e) => onChange(e.target.value.replace(/\D/g, ''))}
            className="w-20 bg-transparent text-center text-3xl font-extrabold outline-none"
          />
          <span className="text-muted">{unit}</span>
        </div>
        <button
          type="button"
          aria-label={'+ ' + label}
          onClick={() => set(Number(value) + 1)}
          className={btn + ' rounded-r-2xl'}
        >
          +
        </button>
      </div>
    </div>
  )
}

export default function Intake({ onSubmit, loading, error }) {
  const { t, tOr } = useLang()
  const [active, setActive] = useState(null)
  const [quantity, setQuantity] = useState(5)
  const [village, setVillage] = useState('Sangrur')
  const [days, setDays] = useState(7)
  const [baler, setBaler] = useState(false)
  const [tractor, setTractor] = useState(false)
  const [pool, setPool] = useState([])

  function loadPersona(key) {
    const p = PERSONAS[key]
    setActive(key)
    setQuantity(p.quantity)
    setVillage(p.village)
    setDays(p.days)
    setBaler(p.baler)
    setTractor(p.tractor)
    setPool(p.pool)
  }

  function submit() {
    const machinery = []
    if (baler) machinery.push('baler')
    if (tractor) machinery.push('tractor')
    onSubmit({
      crop: 'paddy',
      quantity_tonnes: Number(quantity) || 1,
      village,
      deadline_days: Number(days) || 1,
      machinery,
      residue_condition: 'loose',
      preferences: [],
      pool_farms: pool,
    })
  }

  return (
    <>
      <div className="space-y-5 pb-6">
        <h1 className="text-2xl font-extrabold">{t('inTitle')}</h1>

        <section className="rounded-2xl border border-dashed border-sim bg-white p-3">
          <p className="text-sm font-semibold text-sim">{t('demoTitle')}</p>
          <div className="mt-2 grid grid-cols-3 gap-2">
            {Object.keys(PERSONAS).map((key) => (
              <button
                key={key}
                onClick={() => loadPersona(key)}
                className={
                  'rounded-xl border py-2 transition-all duration-200 active:scale-95 ' +
                  (active === key
                    ? 'border-sim bg-sim text-white shadow-md'
                    : 'border-line bg-white text-sim')
                }
              >
                <span className="block text-lg font-extrabold">{key}</span>
                <span className="block text-xs font-semibold">{t('p' + key + '_title')}</span>
              </button>
            ))}
          </div>
          <p className="mt-2 text-sm text-muted">
            {active ? t('p' + active + '_note') : t('demoHint')}
          </p>
        </section>

        <button
          disabled
          className="flex w-full items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-line bg-white px-4 py-3.5 text-lg font-semibold text-muted"
        >
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <rect x="9" y="3" width="6" height="12" rx="3" />
            <path d="M5 11a7 7 0 0 0 14 0M12 18v3" />
          </svg>
          {t('speak')}
        </button>

        <NumberField
          label={t('qtyLabel')}
          unit={t('tonnesUnit')}
          value={quantity}
          onChange={setQuantity}
        />

        <fieldset>
          <legend className="mb-1.5 font-semibold">{t('villageLabel')}</legend>
          <div className="grid grid-cols-2 gap-2">
            {VILLAGES.map((v) => (
              <button
                key={v}
                type="button"
                aria-pressed={village === v}
                onClick={() => setVillage(v)}
                className={
                  'rounded-2xl border-2 px-3 py-3 text-lg font-semibold transition-all duration-200 active:scale-95 ' +
                  (village === v
                    ? 'border-field bg-field-tint text-field-dark'
                    : 'border-line bg-white text-ink')
                }
              >
                {village === v && <span aria-hidden="true">✓ </span>}
                {tOr('v_' + v, v)}
              </button>
            ))}
          </div>
        </fieldset>

        <NumberField
          label={t('daysLabel')}
          unit={t('daysUnit')}
          value={days}
          onChange={setDays}
        />

        <fieldset>
          <legend className="mb-1.5 font-semibold">{t('machLabel')}</legend>
          <div className="space-y-2">
            <Toggle on={baler} onChange={setBaler} label={t('m_baler')} />
            <Toggle on={tractor} onChange={setTractor} label={t('m_tractor')} />
          </div>
        </fieldset>

        {pool.length > 0 && (
          <section className="card p-4">
            <p className="font-bold">{t('poolWith')}</p>
            <ul className="mt-1 divide-y divide-line">
              {pool.map((f, i) => (
                <li key={i} className="flex justify-between py-2">
                  <span>{tOr('v_' + f.village, f.village)}</span>
                  <span className="font-bold">{t('tonnesVal', { n: f.quantity_tonnes })}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        {error && <Alert>{error}</Alert>}
      </div>

      <ActionBar>
        <PrimaryButton onClick={submit} disabled={loading} loading={loading}>
          {loading ? t('wait') : t('continue')}
        </PrimaryButton>
      </ActionBar>
    </>
  )
}