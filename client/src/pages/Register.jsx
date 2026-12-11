import { Link } from "react-router"
import Input from "../components/Input"
import Logo from "../components/Logo"
import Button from "../components/Button"

const Register = () => {
    return (
        <div className="min-h-dvh flex flex-col justify-center px-6 py-10">

            <div className="mx-auto w-full max-w-sm md:max-w-md md:rounded-3xl md:border md:border-border md:bg-surface md:p-10">

                <Logo className="mb-10" />

                <h1 className="text-2xl font-semibold font-display tracking-tight md:text-3xl">Crie sua conta</h1>

                <form className="mt-8 flex flex-col gap-5">

                    <div className="grid gap-5 sm:grid-cols-2">

                        <div className="flex flex-col gap-2">
                            <label htmlFor="firstName" className="text-sm font-medium text-text">
                                Nome
                            </label>
                            <Input
                                type="text"
                                id="firstName"
                                name="firstName"
                                placeholder="Seu nome"
                                autoComplete="given-name"
                                required
                            />
                        </div>

                        <div className="flex flex-col gap-2">
                            <label htmlFor="lastName" className="text-sm font-medium text-text">
                                Sobrenome
                            </label>
                            <Input
                                type="text"
                                id="lastName"
                                name="lastName"
                                placeholder="Seu sobrenome"
                                autoComplete="family-name"
                                required
                            />
                        </div>
                    </div>

                    <div className="flex flex-col gap-2">
                        <label htmlFor="email" className="text-sm font-medium text-text">
                            Email
                        </label>
                        <Input
                            type="email"
                            id="email"
                            name="email"
                            placeholder="Seu email"
                            autoComplete="email"
                            required
                        />
                    </div>

                    <div className="flex flex-col gap-2">
                        <label htmlFor="password" className="font-medium text-text text-sm">
                            Senha
                        </label>

                        <Input
                            type="password"
                            id="password"
                            name="password"
                            placeholder="Sua senha"
                            autoComplete="new-password"
                            required
                        />

                    </div>

                    <Button type="submit" className="mt-2">
                        Criar conta
                    </Button>
                </form>

                <div className="mt-8 text-center text-sm text-muted">
                    <p>Já tem uma conta? <Link to="/login" className="py-2 font-medium text-primary underline underline-offset-4 hover:text-text">Faça login</Link></p>
                </div>
            </div>
        </div>
    )
}

export default Register