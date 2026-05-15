import { Link } from 'react-router-dom'

import { MOCK_RESERVATIONS } from '../../data/adminMockReservations'

function StatCard({
  title,
  value,
  hint,
}: {
  title: string
  value: string | number
  hint?: string
}) {
  return (
    <article className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-5 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.04)] backdrop-blur-sm">
      <p className="text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-stone-500">{title}</p>
      <p className="mt-2 font-display text-3xl tabular-nums text-stone-50">{value}</p>
      {hint ? <p className="mt-2 text-xs text-stone-500">{hint}</p> : null}
    </article>
  )
}

export default function AdminDashboardPage() {
  const pending = MOCK_RESERVATIONS.filter((r) => r.status === 'en_attente').length
  const confirmed = MOCK_RESERVATIONS.filter((r) => r.status === 'confirmee').length

  return (
    <div className="mx-auto max-w-4xl space-y-8">
      <div>
        <p className="text-[0.65rem] font-semibold uppercase tracking-[0.35em] text-[var(--color-gold)]">
          Synthèse
        </p>
        <h2 className="mt-2 font-display text-2xl text-stone-50 md:text-3xl">Tableau de bord</h2>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-stone-500">
          Aperçu des réservations fictives ci-dessous. La connexion et la persistance arriveront lorsque vous brancherez
          un backend.
        </p>
      </div>

      <section aria-label="Indicateurs" className="grid gap-4 sm:grid-cols-3">
        <StatCard title="À traiter" value={pending} hint="Demandes en attente de confirmation." />
        <StatCard title="Confirmées (échantillon)" value={confirmed} hint="À synchroniser avec le carnet salon." />
        <StatCard
          title="Total affichées"
          value={MOCK_RESERVATIONS.length}
          hint="Lignes de démonstration dans le tableau réservations."
        />
      </section>

      <section
        aria-label="Actions rapides"
        className="rounded-2xl border border-[var(--color-gold)]/20 bg-[var(--color-gold)]/[0.04] p-5 md:p-6"
      >
        <h3 className="font-display text-lg text-stone-100">Étapes suivantes</h3>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-stone-400">
          <li>Consulter la liste sous « Réservations » pour préparer le tableau final.</li>
          <li>Branchez une API puis remplacez les données factices dans <code className="text-[var(--color-gold)]">adminMockReservations</code>.</li>
        </ul>
        <Link
          to="/admin/reservations"
          className="mt-5 inline-flex items-center rounded-full bg-gradient-to-br from-[#d4bc6e] to-[#9a7940] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-stone-950 no-underline shadow-[0_10px_28px_-8px_rgba(201,169,98,0.4)] transition hover:brightness-[1.03] hover:no-underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-gold)]"
        >
          Ouvrir les réservations →
        </Link>
      </section>
    </div>
  )
}
