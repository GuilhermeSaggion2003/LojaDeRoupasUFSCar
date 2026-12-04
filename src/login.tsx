import { useEffect } from 'react'
import { BrandTag } from './components/brand-logo'
import { LoginForm } from './components/login-form'

export default function LoginPage() {
  useEffect(() => {
    document.title = 'Entrar | LojaDeRoupasUFSCar'
  }, [])

  return (
    // O login é sempre claro, como o resto do guia (DESIGN.md), mesmo com o app em modo escuro.
    // overflow-clip: inclinada, a etiqueta passa alguns pixels da borda; sem o corte,
    // a barra de rolagem aparece e some durante o balanço e a página treme.
    <main className="min-h-dvh overflow-clip bg-white text-tinta [color-scheme:light]">
      <div className="mx-auto grid min-h-dvh w-full max-w-5xl grid-cols-1 content-start gap-8 px-6 pb-12 md:grid-cols-[14rem_minmax(0,24rem)] md:content-normal md:justify-center md:gap-24 md:px-10 md:pb-0">
        <BrandTag className="ml-2 md:ml-0" />

        <section aria-labelledby="login-title" className="md:self-start md:pt-[18vh]">
          <h1 id="login-title" className="text-[2rem] leading-tight font-bold tracking-[-0.02em]">
            Entrar
          </h1>
          <p className="mt-2 text-base text-pretty text-tinta-2">
            Acesse o sistema de gestão com seu e-mail e senha.
          </p>

          <LoginForm className="mt-8" />

          <p className="mt-8 text-sm text-tinta-3">
            Acesso restrito a gerentes e funcionários autorizados.
          </p>
        </section>
      </div>
    </main>
  )
}
