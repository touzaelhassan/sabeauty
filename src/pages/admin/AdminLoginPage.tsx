import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { Link, useNavigate } from 'react-router-dom'
import { z } from 'zod'

const loginSchema = z.object({
  email: z.string().trim().min(1, 'Indiquez votre adresse e-mail').email('Adresse e-mail invalide'),
  password: z.string().min(1, 'Indiquez votre mot de passe'),
})

type LoginForm = z.infer<typeof loginSchema>

export default function AdminLoginPage() {
  const navigate = useNavigate()
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginForm>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: '', password: '' },
  })

  function onSubmit(_data: LoginForm) {
    // Frontend only: aucune vérification serveur pour l’instant.
    navigate('/admin/dahsboadr', { replace: true })
  }

  return (
    <div className="relative flex min-h-svh flex-col items-center justify-center bg-[#0a100d] px-4 py-10 text-stone-200">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.35]"
        aria-hidden
        style={{
          backgroundImage:
            'radial-gradient(ellipse 80% 50% at 50% -20%, rgba(201, 169, 98, 0.18), transparent), radial-gradient(ellipse 60% 40% at 100% 100%, rgba(201, 169, 98, 0.08), transparent)',
        }}
      />

      <div className="relative w-full max-w-[22rem]">
        <Link
          to="/"
          className="mb-8 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-stone-500 no-underline outline-offset-4 transition-colors hover:text-[var(--color-gold)] hover:no-underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--color-gold)]"
        >
          ← Site public
        </Link>

        <div className="rounded-2xl border border-white/[0.08] bg-[#0f1612]/90 p-6 shadow-[0_24px_48px_-24px_rgba(0,0,0,0.6)] backdrop-blur-sm sm:p-8">
          <div className="flex items-center gap-3">
            <span
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[var(--color-gold)]/50 bg-black/40 text-[0.6rem] font-semibold tracking-[0.15em] text-[var(--color-gold)]"
              aria-hidden
            >
              AD
            </span>
            <div>
              <p className="text-[0.65rem] font-semibold uppercase tracking-[0.3em] text-[var(--color-gold)]">
                Administration
              </p>
              <h1 className="font-display text-xl font-semibold text-stone-50">Connexion</h1>
            </div>
          </div>

          <p className="mt-4 text-sm leading-relaxed text-stone-500">
            Interface réservée. L’authentification réelle sera branchée au backend plus tard.
          </p>

          <form className="mt-6 space-y-4" onSubmit={handleSubmit(onSubmit)} noValidate>
            <div>
              <label htmlFor="admin-login-email" className="block text-xs font-medium text-stone-400">
                E-mail
              </label>
              <input
                id="admin-login-email"
                type="email"
                autoComplete="email"
                className="mt-1.5 w-full rounded-lg border border-white/[0.08] bg-black/30 px-3 py-2.5 text-sm text-stone-100 outline-none ring-[var(--color-gold)]/0 transition-[border-color,box-shadow] placeholder:text-stone-600 focus:border-[var(--color-gold)]/40 focus:ring-2 focus:ring-[var(--color-gold)]/25"
                placeholder="vous@exemple.com"
                {...register('email')}
              />
              {errors.email ? (
                <p className="mt-1.5 text-xs text-red-400/90" role="alert">
                  {errors.email.message}
                </p>
              ) : null}
            </div>

            <div>
              <label htmlFor="admin-login-password" className="block text-xs font-medium text-stone-400">
                Mot de passe
              </label>
              <input
                id="admin-login-password"
                type="password"
                autoComplete="current-password"
                className="mt-1.5 w-full rounded-lg border border-white/[0.08] bg-black/30 px-3 py-2.5 text-sm text-stone-100 outline-none ring-[var(--color-gold)]/0 transition-[border-color,box-shadow] placeholder:text-stone-600 focus:border-[var(--color-gold)]/40 focus:ring-2 focus:ring-[var(--color-gold)]/25"
                placeholder="••••••••"
                {...register('password')}
              />
              {errors.password ? (
                <p className="mt-1.5 text-xs text-red-400/90" role="alert">
                  {errors.password.message}
                </p>
              ) : null}
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="mt-2 w-full rounded-full bg-gradient-to-br from-[#d4bc6e] to-[#9a7940] px-4 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-stone-950 shadow-[0_10px_28px_-8px_rgba(201,169,98,0.4)] transition hover:brightness-[1.03] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-gold)] disabled:cursor-not-allowed disabled:opacity-60"
            >
              Se connecter
            </button>
          </form>

          <p className="mt-5 text-center text-[0.7rem] text-stone-600">
            Démo : tout identifiant valide mène au tableau de bord.
          </p>
        </div>
      </div>
    </div>
  )
}
