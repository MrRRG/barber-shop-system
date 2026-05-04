import { Link, NavLink, useNavigate } from "react-router-dom";
import { Scissors } from "lucide-react";
import { useEffect, useState } from "react";

function Navbar() {
    const navigate = useNavigate();
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [user, setUser] = useState(null);

    useEffect(() => {
        const logged = localStorage.getItem("isLoggedIn");
        const savedUser = JSON.parse(localStorage.getItem("user"));

        if (logged === "true") {
            setIsLoggedIn(true);
            setUser(savedUser);
        }
    }, []);

    const handleLogout = () => {
        localStorage.removeItem("isLoggedIn");
        navigate("/login");
        window.location.reload();
    };

    const linkClass = ({ isActive }) =>
        `px-4 py-2 rounded-full text-sm transition ${isActive
            ? "bg-cyan-400 text-slate-950 font-bold"
            : "text-slate-300 hover:bg-white/10 hover:text-white"
        }`;

    return (
        <nav className="sticky top-0 z-50 border-b border-white/10 bg-[#07111f]/80 backdrop-blur-xl">
            <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
                <Link to="/" className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-cyan-400 text-slate-950">
                        <Scissors size={24} />
                    </div>
                    <div>
                        <h1 className="text-lg font-black">Royal Cut</h1>
                        <p className="text-xs text-cyan-300">Barber Appointment System</p>
                    </div>
                </Link>

                <div className="hidden items-center gap-2 md:flex">
                    <NavLink to="/" className={linkClass}>Home</NavLink>
                    <NavLink to="/services" className={linkClass}>Services</NavLink>
                    <NavLink to="/booking" className={linkClass}>Booking</NavLink>
                    <NavLink to="/my-appointments" className={linkClass}>My Appointments</NavLink>
                    <NavLink to="/admin" className={linkClass}>Admin</NavLink>
                </div>

                <div className="flex items-center gap-3">
                    {!isLoggedIn ? (
                        <>
                            <Link to="/login" className="hidden rounded-full border border-cyan-400 px-4 py-2 text-sm text-cyan-300 sm:block">
                                Login
                            </Link>
                            <Link to="/register" className="rounded-full bg-cyan-400 px-4 py-2 text-sm font-bold text-slate-950">
                                Register
                            </Link>
                        </>
                    ) : (
                        <>
                            <span className="text-sm text-cyan-300 font-bold">
                                {user?.name}
                            </span>
                            <button
                                onClick={handleLogout}
                                className="rounded-full border border-red-400 px-4 py-2 text-sm text-red-400 hover:bg-red-500/10"
                            >
                                Logout
                            </button>
                        </>
                    )}
                </div>
            </div>
        </nav>
    );
}

export default Navbar;