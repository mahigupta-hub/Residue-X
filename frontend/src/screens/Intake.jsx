import { useState } from 'react'
import { ActionBar, Alert, PrimaryButton, Toggle } from '../components/ui'
import { useLang } from '../i18n'
import VoiceInput from '../components/VoiceInput'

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
  const { lang, t, tOr } = useLang()
  const [active, setActive] = useState(null)
  const [quantity, setQuantity] = useState(5)
  const [village, setVillage] = useState('Sangrur')
  const [days, setDays] = useState(7)
  const [baler, setBaler] = useState(false)
  const [tractor, setTractor] = useState(false)
  const [pool, setPool] = useState([])

  function handleVoiceApply(text) {
  const spoken = text.toLowerCase()

  // Extract quantity in tonnes
const quantityWords = [
  { words: ['एक', 'ਇੱਕ', 'ਇਕ'], value: 1 },
  { words: ['दो', 'ਦੋ'], value: 2 },
  { words: ['तीन', 'ਤਿੰਨ'], value: 3 },
  { words: ['चार', 'ਚਾਰ'], value: 4 },
  { words: ['पांच', 'पाँच', 'ਪੰਜ'], value: 5 },
  { words: ['छह', 'छः', 'ਛੇ'], value: 6 },
  { words: ['सात', 'ਸੱਤ'], value: 7 },
  { words: ['आठ', 'ਅੱਠ'], value: 8 },
  { words: ['नौ', 'नौਂ', 'ਨੌਂ'], value: 9 },
  { words: ['दस', 'ਦਸ'], value: 10 },
]

const hasTonnes =
  /tonnes?|tons?|टन|ਟਨ/i.test(spoken)

const digitMatch = spoken.match(
  /(\d+(?:\.\d+)?)\s*(?:tonnes?|tons?|टन|ਟਨ)/i
)

const wordMatch = quantityWords.find(({ words }) =>
  words.some((word) => spoken.includes(word))
)

if (digitMatch) {
  setQuantity(Number(digitMatch[1]))
  setActive(null)
} else if (hasTonnes && wordMatch) {
  setQuantity(wordMatch.value)
  setActive(null)
}

  // Match village names
const VILLAGE_ALIASES = {
  Sangrur: ['sangrur', 'संगरूर', 'ਸੰਗਰੂਰ'],
  Sunam: ['sunam', 'सुनाम', 'ਸੁਨਾਮ'],
  Dhuri: ['dhuri', 'धूरी', 'ਧੂਰੀ'],
  Bhawanigarh: ['bhawanigarh', 'भवानीगढ़', 'ਭਵਾਨੀਗੜ੍ਹ'],
}

const normalizedSpoken = spoken.normalize('NFC').toLocaleLowerCase()

const villageMatch = Object.entries(VILLAGE_ALIASES).find(
  ([village, aliases]) =>
    aliases.some((alias) =>
      normalizedSpoken.includes(
        alias.normalize('NFC').toLocaleLowerCase()
      )
    )
)

if (villageMatch) {
  setVillage(villageMatch[0])
  setActive(null)
}

  // Extract deadline in days
  const daysMatch = spoken.match(/(\d+)\s*(?:days?|दिन|ਦਿਨ)/i)

  if (daysMatch) {
    setDays(Number(daysMatch[1]))
    setActive(null)
  }

 // Detect machinery
    const machineryText = spoken.normalize('NFC').toLocaleLowerCase()

    const mentionsBaler =
      /\bbaler\b/i.test(spoken) ||
      machineryText.includes('\u092c\u0947\u0932\u0930') ||
      machineryText.includes('\u0a2c\u0a48\u0a32\u0a30') ||
      machineryText.includes('ਬੈਲਰ')

    const mentionsTractor =
      /\btractor\b/i.test(spoken) ||
      machineryText.includes('\u091f\u094d\u0930\u0948\u0915\u094d\u091f\u0930') ||
      machineryText.includes('\u0a1f\u0a30\u0a48\u0a15\u0a1f\u0a30')

    if (mentionsBaler) {
      setBaler(true)
      setActive(null)
    }

    if (mentionsTractor) {
      setTractor(true)
      setActive(null)
    }
  }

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

        <VoiceInput
          lang={lang}
          onApply={handleVoiceApply}
        />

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