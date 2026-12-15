import { Link } from "react-router"
import Logo from "../components/Logo"
import Button from "../components/Button"
import FormField from "../components/FormField"

const ForgotPassword = () => {


    return (
        <div className="min-h-dvh flex flex-col justify-center px-6 py-10">
            <div className="mx-auto w-full max-w-sm md:max-w-md md:rounded-3xl md:border md:border-border md:bg-surface md:p-10">

                <Logo className="mb-10" />

                <h1 className="text-2xl font-semibold font-display tracking-tight md:text-3xl">Recuperar senha</h1>
                <p className="mt-2 text-sm text-muted">
                    Informe seu email e enviaremos um código de 6 dígitos para você criar uma nova senha.
                </p>

                <form className="mt-8 flex flex-col gap-5">
                    <FormField
                        label="Email"
                        id="email"
                        type="email"
                        placeholder="Seu email"
                        autoComplete="email"
                        required
                    />

                    <Button type="submit" className="mt-2">
                        Receber Código
                    </Button>
                </form>

                <div className="mt-8 text-center text-sm text-muted">
                    <Link to="/login" className="py-2 font-medium text-primary underline underline-offset-4 hover:text-text">
                        Voltar para o login
                    </Link>
                </div>

            </div>
        </div>
    )
}

export default ForgotPassword