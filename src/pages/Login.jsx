import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Lock } from "lucide-react";

function Login() {
    const navigate = useNavigate();
    const [phone, setPhone] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    const handleLogin = () => {
        const savedUser = JSON.parse(localStorage.getItem("user"));

        if (!savedUser) {
            setError("No account found. Please register first.");
            return;
        }

        if (phone === savedUser.phone && password === savedUser.password) {
            localStorage.setItem("isLoggedIn", "true");
            window.location.href = "/";
        } else {
            setError("Wrong mobile number or password.");
        }
    };

    return (
        <main className="flex min-h-[85vh] items-center justify-center px-6 py-16">
            <div className="w-full max-w-md rounded-[2rem] border border-cyan-400/30 bg-white/10 p-8 shadow-2xl shadow-cyan-900/20 backdrop-blur">
                <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-3xl bg-cyan-400 text-slate-950">
                    <Lock size={30} />
                </div>

                <h1 className="text-center text-4xl font-black">Welcome Back</h1>
                <p className="mt-3 text-center text-slate-400">
                    Login to manage your appointments.
                </p>

                {error && (
                    <div className="mt-5 rounded-2xl border border-red-400/30 bg-red-500/10 px-4 py-3 text-center text-sm font-bold text-red-300">
                        {error}
                    </div>
                )}

                <form className="mt-8 space-y-5">
                    <input
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full rounded-2xl border border-white/10 bg-[#0d1b2d] px-5 py-4 text-white outline-none focus:border-cyan-400"
                        placeholder="Mobile Number"
                    />

                    <input
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        type="password"
                        className="w-full rounded-2xl border border-white/10 bg-[#0d1b2d] px-5 py-4 text-white outline-none focus:border-cyan-400"
                        placeholder="Password"
                    />

                    <button
                        type="button"
                        onClick={handleLogin}
                        className="w-full rounded-2xl bg-cyan-400 py-4 font-black text-slate-950 transition hover:scale-[1.02]"
                    >
                        Login
                    </button>
                </form>

                <p className="mt-6 text-center text-sm text-slate-400">
                    Don’t have an account?{" "}
                    <Link to="/register" className="font-bold text-cyan-300">
                        Register
                    </Link>
                </p>
            </div>
        </main>
    );
}

export default Login;