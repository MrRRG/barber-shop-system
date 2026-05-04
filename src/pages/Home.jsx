import { Link } from "react-router-dom";
import { CalendarCheck, ShieldCheck, Star, Clock, Sparkles, Scissors } from "lucide-react";

function Home() {
    return (
        <main className="overflow-hidden">
            <section className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 py-20 lg:grid-cols-2">
                <div className="absolute left-10 top-20 h-72 w-72 rounded-full bg-cyan-400/20 blur-3xl" />
                <div className="absolute bottom-10 right-10 h-72 w-72 rounded-full bg-blue-600/20 blur-3xl" />

                <div className="relative z-10">
                    <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-2 text-sm font-bold text-cyan-300">
                        <Sparkles size={16} />
                        Premium Digital Booking Experience
                    </div>

                    <h1 className="max-w-3xl text-5xl font-black leading-tight md:text-7xl">
                        Book Your Cut.
                        <span className="block bg-gradient-to-r from-cyan-300 to-blue-400 bg-clip-text text-transparent">
                            Skip The Wait.
                        </span>
                    </h1>

                    <p className="mt-6 max-w-xl text-lg leading-8 text-slate-300">
                        A modern barber shop appointment system built to manage customers,
                        services, bookings, invoices, and feedback with a clean professional dashboard.
                    </p>

                    <div className="mt-9 flex flex-wrap gap-4">
                        <Link
                            to="/booking"
                            className="rounded-2xl bg-cyan-400 px-7 py-4 font-black text-slate-950 shadow-2xl shadow-cyan-400/20 transition hover:scale-105"
                        >
                            Book Appointment
                        </Link>

                        <Link
                            to="/services"
                            className="rounded-2xl border border-white/15 px-7 py-4 font-bold text-white transition hover:border-cyan-400 hover:bg-white/10"
                        >
                            View Services
                        </Link>
                    </div>

                    <div className="mt-12 grid grid-cols-3 gap-4">
                        {[
                            ["24/7", "Booking"],
                            ["5+", "Services"],
                            ["Fast", "Queue"],
                        ].map(([num, text]) => (
                            <div key={text} className="rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur">
                                <h3 className="text-2xl font-black text-cyan-300">{num}</h3>
                                <p className="text-sm text-slate-400">{text}</p>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="relative z-10">
                    <div className="rounded-[2rem] border border-cyan-400/30 bg-white/10 p-4 shadow-2xl shadow-cyan-900/30 backdrop-blur">
                        <div className="rounded-[1.5rem] bg-[#0d1b2d] p-6">
                            <div className="mb-6 flex items-center justify-between">
                                <div>
                                    <p className="text-sm text-slate-400">Today’s Schedule</p>
                                    <h2 className="text-2xl font-black">Royal Cut Dashboard</h2>
                                </div>
                                <div className="rounded-2xl bg-cyan-400 p-3 text-slate-950">
                                    <Scissors />
                                </div>
                            </div>

                            <div className="space-y-4">
                                {[
                                    ["10:00 AM", "Classic Haircut", "Confirmed"],
                                    ["11:30 AM", "Beard Trim", "Waiting"],
                                    ["01:00 PM", "Full Grooming", "Confirmed"],
                                ].map(([time, service, status]) => (
                                    <div key={time} className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 p-4">
                                        <div>
                                            <p className="font-black">{service}</p>
                                            <p className="text-sm text-slate-400">{time}</p>
                                        </div>
                                        <span className="rounded-full bg-cyan-400/10 px-3 py-1 text-xs font-bold text-cyan-300">
                                            {status}
                                        </span>
                                    </div>
                                ))}
                            </div>

                            <div className="mt-6 grid grid-cols-3 gap-3">
                                {[
                                    [CalendarCheck, "Bookings"],
                                    [ShieldCheck, "Secure"],
                                    [Star, "Reviews"],
                                ].map(([Icon, label]) => (
                                    <div key={label} className="rounded-2xl bg-cyan-400/10 p-4 text-center">
                                        <Icon className="mx-auto mb-2 text-cyan-300" />
                                        <p className="text-xs font-bold text-slate-300">{label}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
}

export default Home;