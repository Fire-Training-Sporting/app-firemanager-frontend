import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import logoFire from "../../assets/logo2.png";
import fireIcon from "../../assets/fireIcon.png";
import emailIcon from "../../assets/email.png";
import lockIcon from "../../assets/lock.png";
import loginIcon from "../../assets/login.png";
import visibilityIcon from "../../assets/visibility.png";
import visibilityOffIcon from "../../assets/visibility-off.png";
import InputComponent from "../utils/InputComponent";
import { BtnGreen } from "../utils/Buttons/BtnGreen";
import AlertMessage from "../utils/AlertMessage";
import api from "../../provider/api";

export async function login(email, senha) {
    // Limpar qualquer token existente antes do login
    sessionStorage.removeItem("token");
    sessionStorage.removeItem("cargo");
    sessionStorage.removeItem("usuario");

    const response = await api.post("/usuarios/login", { email, senha });
    const data = response.data;

    sessionStorage.setItem("token", data.token);
    sessionStorage.setItem("cargo", data.cargo);
    sessionStorage.setItem("usuario", JSON.stringify(data));
    return data;
}

export function TelaLogin() {
    const navigate = useNavigate();
    const [email, setEmail] = useState("");
    const [senha, setSenha] = useState("");
    const [erro, setErro] = useState("");
    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);

    async function handleLogin(event) {
        event?.preventDefault();
        if (loading) return;
        setErro("");
        setLoading(true);
        try {
            await login(email, senha);
            navigate("/agendamentos");
        } catch (e) {
            setErro(
                e?.response?.data?.message ||
                e?.response?.data?.error ||
                e?.message ||
                "Email ou senha inválidos"
            );
        } finally {
            setLoading(false);
        }
    }

    return (
        <main className="min-h-screen font-[Montserrat,sans-serif]">
            <section className="grid min-h-screen md:grid-cols-[34%_66%]">
                <aside className="hidden items-center justify-center bg-white px-8 py-16 md:flex md:px-8 md:py-12">
                    <img
                        className="h-auto w-[min(470px,80%)] object-contain md:w-[min(540px,84%)]"
                        src={logoFire}
                        alt="Logo Fire Training Sporting"
                    />
                </aside>

                <section className="flex items-center justify-center bg-[#ec7200] px-[2.5%] py-12 md:px-10 md:py-14">
                    <form
                        onSubmit={handleLogin}
                        className="w-full max-w-125 rounded-2xl bg-[#242525] p-8 shadow-[0_16px_35px_rgba(0,0,0,0.16)] md:p-10"
                    >
                        {/* No desktop o logo já aparece na coluna branca; no celular ela some, então mostra a marca aqui. */}
                        <div className="mb-6 flex items-center gap-3 md:hidden">
                            <img src={fireIcon} alt="" className="h-16 w-16 shrink-0 object-contain" />
                            <span className="text-2xl font-semibold tracking-wide text-white">Fire Manager</span>
                        </div>

                        <h1 className="mb-6 text-[clamp(2rem,2.8vw,3rem)] leading-[1.08] font-extrabold text-white">
                            Olá,
                            <br />
                            Bem-vindo!
                        </h1>

                        <InputComponent
                            label="Email"
                            id="login-email"
                            name="email"
                            type="email"
                            autoComplete="email"
                            placeholder="seuemail@email.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            containerClassName="mb-0"
                            labelClassName="my-2 block text-[clamp(1.15rem,1.4vw,1.35rem)] font-medium text-white"
                            leftIcon={<img src={emailIcon} alt="" className="h-6 w-6 object-contain" />}
                            inputClassName="w-full rounded-[9px] border-0 bg-[#e6e7ed] py-4 pl-12 pr-4 text-lg text-[#1f1f1f] outline-none focus:ring-3 focus:ring-white/25"
                        />

                        <InputComponent
                            label="Senha"
                            id="login-password"
                            name="password"
                            type={showPassword ? "text" : "password"}
                            autoComplete="current-password"
                            placeholder="Digite sua senha"
                            value={senha}
                            onChange={(e) => setSenha(e.target.value)}
                            containerClassName="mb-0"
                            labelClassName="mb-[0.55rem] mt-[0.65rem] block text-[clamp(1.15rem,1.4vw,1.35rem)] font-medium text-white"
                            leftIcon={<img src={lockIcon} alt="" className="h-6 w-6 object-contain" />}
                            rightIcon={
                                <img
                                    src={showPassword ? visibilityOffIcon : visibilityIcon}
                                    alt=""
                                    className="h-6 w-6 object-contain"
                                />
                            }
                            rightAction={() => setShowPassword((prev) => !prev)}
                            inputClassName="w-full rounded-[9px] border-0 bg-[#e6e7ed] py-4 pl-12 pr-14 text-lg text-[#1f1f1f] outline-none focus:ring-3 focus:ring-white/25"
                        />

                        <div className="my-4 flex justify-start">
                            <Link to="/recuperar-senha" className="text-sm font-medium text-white underline underline-offset-2 hover:text-white/80">
                                Esqueceu sua senha?
                            </Link>
                        </div>

                        <AlertMessage variant="error" message={erro} className="mt-2 mb-0" />

                        <BtnGreen
                            content={(
                                <span className="flex items-center justify-center gap-2 pt-1 pb-1">
                                    <img src={loginIcon} alt="" className="h-5 w-5" />
                                    <p>{loading ? "Entrando..." : "Entrar"}</p>
                                </span>
                            )}
                            type="submit"
                            disabled={loading}
                            ariaBusy={loading}
                            className="w-full py-2 text-base font-semibold transition hover:brightness-95"
                        />
                    </form>
                </section>
            </section>
        </main>
    );
}