import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { UserPlus } from "lucide-react";

function Register() {
    const navigate = useNavigate();

    const [form, setForm] = useState({
        name: "",
        phone: "",
        address: "",
        password: "",
    });

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleRegister = () => {
        localStorage.setItem("user", JSON.stringify(form));
        navigate("/login");
    };

    return (
        <main className="flex min-h-[85vh] items-center justify-center px-6 py-16">
            <div className="w-full max-w-lg rounded-[2rem] border border-cyan-400/30 bg-white/10 p-8 shadow-2xl shadow-cyan-900/20 backdrop-blur">
                <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-3xl bg-cyan-400 text-slate-950">
                    <UserPlus size={30} />
                </div>

                <h1 className="text-center text-4xl font-black">Create Account</h1>
                <p className="mt-3 text-center text-slate-400">
                    Register as a customer and start booking.
                </p>

                <form className="mt-8 grid gap-5">
                    <input
                        name="name"
                        onChange={handleChange}
                        className="rounded-2xl border border-white/10 bg-[#0d1b2d] px-5 py-4 outline-none focus:border-cyan-400"
                        placeholder="Full Name"
                    />

                    <input
                        name="phone"
                        onChange={handleChange}
                        className="rounded-2xl border border-white/10 bg-[#0d1b2d] px-5 py-4 outline-none focus:border-cyan-400"
                        placeholder="Mobile Number"
                    />

                    <input
                        name="address"
                        onChange={handleChange}
                        className="rounded-2xl border border-white/10 bg-[#0d1b2d] px-5 py-4 outline-none focus:border-cyan-400"
                        placeholder="Address"
                    />

                    <input
                        name="password"
                        type="password"
                        onChange={handleChange}
                        className="rounded-2xl border border-white/10 bg-[#0d1b2d] px-5 py-4 outline-none focus:border-cyan-400"
                        placeholder="Password"
                    />

                    <button
                        type="button"
                        onClick={handleRegister}
                        className="rounded-2xl bg-cyan-400 py-4 font-black text-slate-950 transition hover:scale-[1.02]"
                    >
                        Register
                    </button>
                </form>

                <p className="mt-6 text-center text-sm text-slate-400">
                    Already have an account?{" "}
                    <Link to="/login" className="font-bold text-cyan-300">
                        Login
                    </Link>
                </p>
            </div>
        </main>
    );
}

export default Register;