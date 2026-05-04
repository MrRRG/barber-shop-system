import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";

const times = ["10:00 AM", "11:30 AM", "01:00 PM", "03:00 PM", "05:30 PM", "08:00 PM"];

const defaultServices = [
    { title: "Classic Haircut" },
    { title: "Beard Trim" },
    { title: "Royal Package" },
    { title: "Hair Styling" },
    { title: "Facial Care" },
    { title: "VIP Grooming" },
];

function Booking() {
    const navigate = useNavigate();
    const location = useLocation();
    const [selectedTime, setSelectedTime] = useState("10:00 AM");
    const [toast, setToast] = useState("");
    const services = JSON.parse(localStorage.getItem("services")) || defaultServices;

    const [form, setForm] = useState({
        name: "",
        phone: "",
        service: location.state?.service || "Classic Haircut",
        date: "",
    });

    useEffect(() => {
        const user = JSON.parse(localStorage.getItem("user"));

        if (user) {
            setForm((prev) => ({
                ...prev,
                name: user.name,
                phone: user.phone,
            }));
        }
    }, []);

    const handleBooking = () => {
        const user = JSON.parse(localStorage.getItem("user"));

        if (!user) {
            navigate("/login");
            return;
        }

        if (!form.name || !form.phone || !form.date) {
            setToast("Please fill all fields.");
            setTimeout(() => setToast(""), 2000);
            return;
        }

        const newAppointment = {
            id: Date.now(),
            ...form,
            time: selectedTime,
            user: user.name,
            status: "Confirmed",
        };

        const oldAppointments = JSON.parse(localStorage.getItem("appointments")) || [];
        localStorage.setItem("appointments", JSON.stringify([...oldAppointments, newAppointment]));

        setToast("Appointment booked successfully!");

        setTimeout(() => {
            navigate("/my-appointments");
        }, 1000);
    };

    return (
        <main className="mx-auto grid max-w-7xl gap-8 px-6 py-16 lg:grid-cols-2">
            {toast && (
                <div className="fixed right-6 top-24 z-50 rounded-2xl border border-cyan-400/30 bg-cyan-400 px-5 py-3 font-black text-slate-950 shadow-xl">
                    {toast}
                </div>
            )}

            <section>
                <p className="font-bold text-cyan-300">Book Now</p>
                <h1 className="mt-3 text-4xl font-black md:text-6xl">Reserve Your Appointment</h1>
                <p className="mt-5 max-w-xl text-slate-400">
                    Select your service, date, and time. The system will save your booking and show it in your appointments page.
                </p>

                <div className="mt-10 rounded-[2rem] border border-white/10 bg-white/5 p-6">
                    <h2 className="mb-5 text-2xl font-black">Available Times</h2>

                    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                        {times.map((time) => (
                            <button
                                key={time}
                                type="button"
                                onClick={() => setSelectedTime(time)}
                                className={`rounded-2xl border px-4 py-3 font-bold transition ${selectedTime === time
                                    ? "border-cyan-400 bg-cyan-400 text-slate-950"
                                    : "border-white/10 bg-white/5 text-slate-300 hover:border-cyan-400"
                                    }`}
                            >
                                {time}
                            </button>
                        ))}
                    </div>
                </div>
            </section>

            <section className="rounded-[2rem] border border-cyan-400/30 bg-white/10 p-6 shadow-2xl shadow-cyan-900/20 backdrop-blur">
                <h2 className="mb-6 text-3xl font-black">Appointment Details</h2>

                <form className="space-y-5">
                    <input
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        className="w-full rounded-2xl border border-white/10 bg-[#0d1b2d] px-5 py-4 text-white outline-none focus:border-cyan-400"
                        placeholder="Full Name"
                    />

                    <input
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        className="w-full rounded-2xl border border-white/10 bg-[#0d1b2d] px-5 py-4 text-white outline-none focus:border-cyan-400"
                        placeholder="Mobile Number"
                    />

                    <select
                        value={form.service}
                        onChange={(e) => setForm({ ...form, service: e.target.value })}
                        className="w-full rounded-2xl border border-white/10 bg-[#0d1b2d] px-5 py-4 text-white outline-none focus:border-cyan-400"
                    >
                        {services.map((svc) => (
                            <option key={svc.title} value={svc.title}>
                                {svc.title}
                            </option>
                        ))}
                    </select>

                    <input
                        type="date"
                        min={new Date().toISOString().split("T")[0]}
                        value={form.date}
                        onChange={(e) => setForm({ ...form, date: e.target.value })}
                        className="w-full rounded-2xl border border-white/10 bg-[#0d1b2d] px-5 py-4 text-white outline-none focus:border-cyan-400"
                    />

                    <div className="rounded-2xl border border-cyan-400/30 bg-cyan-400/10 px-5 py-4">
                        <p className="text-sm text-slate-400">Selected Time</p>
                        <p className="mt-1 text-xl font-black text-cyan-300">{selectedTime}</p>
                    </div>

                    <button
                        type="button"
                        onClick={handleBooking}
                        className="w-full rounded-2xl bg-cyan-400 py-4 font-black text-slate-950 transition hover:scale-[1.02]"
                    >
                        Confirm Booking
                    </button>
                </form>
            </section>
        </main>
    );
}

export default Booking;