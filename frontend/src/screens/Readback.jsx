import { ActionBar, Alert, PrimaryButton, SecondaryButton } from '../components/ui'
import { useLang } from '../i18n'

export default function Readback({ caseData, onConfirm, onEdit, loading, error }) {
  const { t, tOr } = useLang()

  const machinery = caseData.machinery?.length
    ? caseData.machinery.map((m) => tOr('m_' + m, m)).join(', ')
    : t('none')

  const rows = [
    [t('crop'), caseData.crop === 'paddy' ? t('paddy') : caseData.crop],
    [
      t('straw'),
      caseData.quantity_tonnes ? t('tonnesVal', { n: caseData.quantity_tonnes }) : null,
    ],
    [t('villageLabel'), caseData.village ? tOr('v_' + caseData.village, caseData.village) : null],
    [t('deadline'), caseData.deadline_days ? t('daysVal', { n: caseData.deadline_days }) : null],
    [t('machinery'), machinery],
  ]

  return (
    <>
      <div className="space-y-5 pb-6">
        <div>
          <h1 className="text-2xl font-extrabold">{t('rbTitle')}</h1>
          <p className="mt-1 text-muted">{t('rbSub')}</p>
        </div>

        <dl className="card divide-y divide-line">
          {rows.map(([label, value]) => (
            <div key={label} className="flex items-center justify-between gap-4 px-4 py-3.5">
              <dt className="text-muted">{label}</dt>
              <dd className={'text-lg font-bold ' + (value ? '' : 'text-cost')}>
                {value || t('notTold')}
              </dd>
            </div>
          ))}
        </dl>

        {caseData.pool_farms?.length > 0 && (
          <section className="card p-4">
            <p className="font-bold">{t('poolingWith')}</p>
            <ul className="mt-1 divide-y divide-line">
              {caseData.pool_farms.map((f, i) => (
                <li key={i} className="flex justify-between py-2">
                  <span>{tOr('v_' + f.village, f.village)}</span>
                  <span className="font-bold">{t('tonnesVal', { n: f.quantity_tonnes })}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        {caseData.missing_fields?.length > 0 && (
          <Alert>{t('missing', { x: caseData.missing_fields.join(', ') })}</Alert>
        )}
        {error && <Alert>{error}</Alert>}
      </div>

      <ActionBar>
        <PrimaryButton onClick={onConfirm} disabled={loading} loading={loading}>
          {loading ? t('wait') : t('yesCorrect')}
        </PrimaryButton>
        <SecondaryButton onClick={onEdit}>{t('change')}</SecondaryButton>
      </ActionBar>
    </>
  )
}