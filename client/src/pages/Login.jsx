import { Link } from "react-router"
import Input from "../components/Input"
import Logo from "../components/Logo"

const Login = () => {
    return (
        <div className="min-h-dvh flex flex-col justify-center px-6 py-10">

            <div className="mx-auto w-full max-w-sm md:max-w-md md:rounded-3xl md:border md:border-border md:bg-surface md:p-10">

                <Logo className="mb-10" />

                <h1 className="text-2xl font-semibold font-display tracking-tight md:text-3xl">Acesse sua conta</h1>

                <form className="mt-8 flex flex-col gap-5">

                    <div className="flex flex-col gap-2">
                        <label htmlFor="email" className="text-sm font-medium text-text">
                            Email
                        </label>
                        <Input
                            type="email"
                            id="email"
                            name="email"
                            placeholder="Digite seu email"
                            autoComplete="email"
                            required
                        />
                    </div>

                    <div className="flex flex-col gap-2">
                        <div className="flex items-center justify-between text-sm">
                            <label htmlFor="password" className="font-medium text-text">
                                Senha
                            </label>
                            <Link to="/forgot-password" className="text-muted hover:text-text hover:underline py-2 -my-2">
                                Esqueceu sua senha?
                            </Link>
                        </div>

                        <Input
                            type="password"
                            id="password"
                            name="password"
                            placeholder="Digite sua senha"
                            autoComplete="current-password"
                            required
                        />

                    </div>

                    <button
                        type="submit"
                        className="mt-2 w-full rounded-full bg-primary text-on-primary py-3 text-sm font-medium transition hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
                    >
                        Entrar
                    </button>
                </form>

                <div className="mt-8 text-center text-sm text-muted">
                    <p>Ainda não tem conta? <Link to="/register" className="py-2 font-medium text-primary underline underline-offset-4 hover:text-text">Crie uma</Link></p>
                </div>
            </div>
        </div>
    )
}

export default Login