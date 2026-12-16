import { Link, useNavigate } from "react-router"
import { useState } from "react"
import Logo from "../components/Logo"
import Button from "../components/Button"
import FormField from "../components/FormField"

const ForgotPassword = () => {

    const navigate = useNavigate()
    const [step, setStep] = useState(1)
    const [email, setEmail] = useState("")
    const [newPassword, setNewPassword] = useState("")
    const [confirmNewPassword, setConfirmNewPassword] = useState("")
    const [messageError, setMessageError] = useState("")

    const handleSubmit = (e) => {
        e.preventDefault()
        if (step === 3) {
            if (newPassword === confirmNewPassword) {
                navigate("/login")
            } else {
                setMessageError("As senhas não coincidem. Digite a mesma senha nos dois campos.")
            }
        } else {
            setStep(step + 1)
        }
    }

    return (
        <div className="min-h-dvh flex flex-col justify-center px-6 py-10">
            <div className="mx-auto w-full max-w-sm md:max-w-md md:rounded-3xl md:border md:border-border md:bg-surface md:p-10">

                <Logo className="mb-10" />

                {step === 1 && (
                    <>
                        <h1 className="text-2xl font-semibold font-display tracking-tight md:text-3xl">Redefinição de senha</h1>
                        <p className="mt-2 text-sm text-muted">
                            Informe seu email para receber um código de verificação e redefinir sua senha.
                        </p>

                        <form className="mt-8 flex flex-col gap-5" onSubmit={handleSubmit}>
                            <FormField
                                label="Email"
                                id="email"
                                type="email"
                                placeholder="Seu email"
                                autoComplete="email"
                                required
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                            />

                            <Button type="submit" className="mt-2">
                                Receber Código
                            </Button>
                        </form>
                    </>
                )}

                {step === 2 && (
                    <>
                        <h1 className="text-2xl font-semibold font-display tracking-tight md:text-3xl">Acabamos de enviar um código para seu e-mail</h1>
                        <p className="mt-2 text-sm text-muted">
                            Insira no campo abaixo o código de verificação de 6 dígitos enviado para {email}.
                        </p>

                        <button className="py-2 font-medium text-primary hover:text-text text-sm" type="button" onClick={() => setStep(1)}>Trocar email</button>

                        <form className="mt-8 flex flex-col gap-5" onSubmit={handleSubmit}>
                            <FormField
                                label="Código de Verificação"
                                id="verificationCode"
                                type="text"
                                placeholder="Código de verificação"
                                autoComplete="one-time-code"
                                required
                            />

                            <Button type="submit" className="mt-2">
                                Verificar Código
                            </Button>
                        </form>
                    </>
                )}

                {step === 3 && (
                    <>
                        <h1 className="text-2xl font-semibold font-display tracking-tight md:text-3xl">Criar nova senha</h1>
                        <p className="mt-2 text-sm text-muted">
                            Sua senha deve ter pelo menos 8 caracteres.
                        </p>

                        <form className="mt-8 flex flex-col gap-5" onSubmit={handleSubmit}>
                            {messageError !== "" && (
                                <p
                                    className="text-sm text-negative"
                                    role="alert"
                                >
                                    {messageError}
                                </p>
                            )}
                            <FormField
                                label="Senha"
                                id="newPassword"
                                type="password"
                                placeholder="Sua nova senha"
                                autoComplete="new-password"
                                minLength="8"
                                required
                                value={newPassword}
                                onChange={(e) => setNewPassword(e.target.value)}
                            />

                            <FormField
                                label="Confirmar Senha"
                                id="confirmNewPassword"
                                type="password"
                                placeholder="Confirme sua nova senha"
                                autoComplete="new-password"
                                minLength="8"
                                required
                                value={confirmNewPassword}
                                onChange={(e) => setConfirmNewPassword(e.target.value)}
                            />

                            <Button type="submit" className="mt-2">
                                Redefinir Senha
                            </Button>
                        </form>
                    </>
                )}

                <div className="mt-8 text-center text-sm text-muted">
                    <Link to="/login" className="py-2 font-medium text-primary underline underline-offset-4 hover:text-text">
                        Voltar ao login
                    </Link>
                </div>

            </div>
        </div>
    )
}

export default ForgotPassword