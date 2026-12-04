import { signInWithEmailAndPassword } from 'firebase/auth'
import { FirebaseError } from 'firebase/app'
import { auth } from '../firebase'
import { useRef, useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { AlertCircle, Eye, EyeOff, Loader2 } from 'lucide-react'
import { cn } from '../lib/utils'

type Errors = { email?: string; password?: string }

const inputClass =
  'h-12 w-full rounded-lg border border-linha-campo bg-white px-3.5 text-base text-tinta placeholder:text-tinta-3 transition-colors outline-none focus-visible:border-acao focus-visible:ring-1 focus-visible:ring-acao aria-invalid:border-erro-texto aria-invalid:focus-visible:ring-erro-texto'

/** Mensagem de falha do login conforme o código devolvido pelo Firebase Auth. */
function loginErrorMessage(error: unknown): string {
  const code = error instanceof FirebaseError ? error.code : ''
  if (code === 'auth/network-request-failed') {
    return 'Sem conexão. Verifique a internet e tente de novo.'
  }
  if (code === 'auth/too-many-requests') {
    return 'Muitas tentativas seguidas. Aguarde alguns minutos e tente de novo.'
  }
  return 'E-mail ou senha incorretos. Confira os dados e tente de novo.'
}

export function LoginForm({ className }: { className?: string }) {
  const navigate = useNavigate()
  const emailRef = useRef<HTMLInputElement>(null)
  const passwordRef = useRef<HTMLInputElement>(null)

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [errors, setErrors] = useState<Errors>({})
  const [formError, setFormError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setFormError(null)

    const nextErrors: Errors = {}
    if (!email) nextErrors.email = 'Informe seu e-mail.'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) nextErrors.email = 'Digite um e-mail válido.'
    if (!password) nextErrors.password = 'Informe sua senha.'

    setErrors(nextErrors)
    if (nextErrors.email) {
      emailRef.current?.focus()
      return
    }
    if (nextErrors.password) {
      passwordRef.current?.focus()
      return
    }

    setLoading(true)
    try {
      await signInWithEmailAndPassword(auth, email, password)
      navigate('/produtos')
    } catch (error) {
      console.error('Erro na autenticação:', error)
      setFormError(loginErrorMessage(error))
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate className={cn('flex flex-col gap-5', className)}>
      <div className="flex flex-col gap-1.5">
        <label htmlFor="email" className="text-sm font-semibold text-tinta">
          E-mail
        </label>
        <input
          ref={emailRef}
          id="email"
          name="email"
          type="email"
          inputMode="email"
          autoComplete="email"
          autoCapitalize="none"
          spellCheck={false}
          required
          value={email}
          onChange={(e) => {
            setEmail(e.target.value)
            if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }))
          }}
          placeholder="voce@lojaufscar.com.br"
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? 'email-error' : undefined}
          className={inputClass}
        />
        {errors.email && (
          <p id="email-error" className="text-sm text-erro-texto">
            {errors.email}
          </p>
        )}
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="password" className="text-sm font-semibold text-tinta">
          Senha
        </label>
        <div className="relative">
          <input
            ref={passwordRef}
            id="password"
            name="password"
            type={showPassword ? 'text' : 'password'}
            autoComplete="current-password"
            required
            value={password}
            onChange={(e) => {
              setPassword(e.target.value)
              if (errors.password) setErrors((prev) => ({ ...prev, password: undefined }))
            }}
            aria-invalid={Boolean(errors.password)}
            aria-describedby={errors.password ? 'password-error' : undefined}
            className={cn(inputClass, 'pr-12')}
          />
          <button
            type="button"
            onClick={() => setShowPassword((v) => !v)}
            aria-label={showPassword ? 'Ocultar senha' : 'Mostrar senha'}
            aria-pressed={showPassword}
            className="absolute top-1/2 right-1 flex size-10 -translate-y-1/2 items-center justify-center rounded-md text-tinta-2 transition-colors hover:text-tinta focus-visible:outline-2 focus-visible:outline-acao"
          >
            {showPassword ? (
              <EyeOff className="size-5" aria-hidden="true" />
            ) : (
              <Eye className="size-5" aria-hidden="true" />
            )}
          </button>
        </div>
        {errors.password && (
          <p id="password-error" className="text-sm text-erro-texto">
            {errors.password}
          </p>
        )}
      </div>

      {formError && (
        <p role="alert" className="flex items-start gap-2 rounded-lg bg-erro-fundo px-3.5 py-3 text-sm text-erro-texto">
          <AlertCircle className="mt-px size-4 shrink-0" aria-hidden="true" />
          {formError}
        </p>
      )}

      <button
        type="submit"
        disabled={loading}
        className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-acao text-base font-semibold text-white transition-colors hover:bg-acao-forte focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-acao disabled:cursor-wait"
      >
        {loading ? (
          <>
            <Loader2 className="size-4 animate-spin motion-reduce:animate-none" aria-hidden="true" />
            Entrando…
          </>
        ) : (
          'Entrar'
        )}
      </button>
    </form>
  )
}
