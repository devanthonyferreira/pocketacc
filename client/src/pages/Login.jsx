const Login = () => {
    return (
        <div>
            <h1>Acesse sua conta</h1>

            <form>
                <label htmlFor="email">Email</label>
                <input type="email" id="email" name="email" placeholder="Digite seu email" required />

                <label htmlFor="password">Senha <a href="/forgot-password">Esqueceu sua senha?</a></label>
                <input type="password" id="password" name="password" placeholder="Digite sua senha" required />

                <button type="submit">Entrar</button>
            </form>

            <p>Ainda não tem conta? <a href="/register">Crie uma</a></p>
        </div >
    )
}

export default Login