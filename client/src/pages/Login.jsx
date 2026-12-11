import { Link } from "react-router"
import Logo from "../components/Logo"
import Button from "../components/Button"
import FormField from "../components/FormField"

const Login = () => {
    return (
        <div className="min-h-dvh flex flex-col justify-center px-6 py-10">

            <div className="mx-auto w-full max-w-sm md:max-w-md md:rounded-3xl md:border md:border-border md:bg-surface md:p-10">

                <Logo className="mb-10" />

                <h1 className="text-2xl font-semibold font-display tracking-tight md:text-3xl">Acesse sua conta</h1>

                <form className="mt-8 flex flex-col gap-5">

                    <FormField
                        label="Email"
                        id="email"
                        type="email"
                        placeholder="Seu email"
                        autoComplete="email"
                        required
                    />

                    <FormField
                        label="Senha"
                        id="password"
                        type="password"
                        placeholder="Sua senha"
                        autoComplete="current-password"
                        required
                        action={
                            <Link to="/forgot-password" className="text-muted hover:text-text hover:underline py-2 -my-2">
                                Esqueceu sua senha?
                            </Link>
                        }
                    />

                    <Button type="submit" className="mt-2">
                        Entrar
                    </Button>

                </form>

                <div className="mt-8 text-center text-sm text-muted">
                    <p>Ainda não tem conta? <Link to="/register" className="py-2 font-medium text-primary underline underline-offset-4 hover:text-text">Crie uma</Link></p>
                </div>

            </div>

        </div>
    )
}

export default Login