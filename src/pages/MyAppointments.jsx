import { useEffect, useState } from "react";

const times = ["10:00 AM", "11:30 AM", "01:00 PM", "03:00 PM", "05:30 PM", "08:00 PM"];

function MyAppointments() {
    const [appointments, setAppointments] = useState([]);
    const [editingId, setEditingId] = useState(null);
    const [editForm, setEditForm] = useState({});
    const [toast, setToast] = useState("");

    const loadAppointments = () => {
        const user = JSON.parse(localStorage.getItem("user"));
        const allAppointments = JSON.parse(localStorage.getItem("appointments")) || [];

        if (!user) {
            setAppointments([]);
            return;
        }

        setAppointments(allAppointments.filter((item) => item.user === user.name));
    };

    useEffect(() => {
        loadAppointments();
    }, []);

    const deleteAppointment = (id) => {
        if (!confirm("Are you sure you want to cancel this appointment?")) return;

        const all = JSON.parse(localStorage.getItem("appointments")) || [];
        const updated = all.filter((item) => item.id !== id);

        localStorage.setItem("appointments", JSON.stringify(updated));
        loadAppointments();

        setToast("Appointment cancelled.");
        setTimeout(() => setToast(""), 2000);
    };

    const startEdit = (item) => {
        setEditingId(item.id);
        setEditForm(item);
    };

    const saveEdit = () => {
        const all = JSON.parse(localStorage.getItem("appointments")) || [];

        const updated = all.map((item) =>
            item.id === editingId ? { ...item, ...editForm } : item
        );

        localStorage.setItem("appointments", JSON.stringify(updated));
        setEditingId(null);
        loadAppointments();

        setToast("Appointment updated successfully!");
        setTimeout(() => setToast(""), 2000);
    };



    return (
        <main className="mx-auto max-w-6xl px-6 py-16">
            {toast && (
                <div className="fixed right-6 top-24 z-50 rounded-2xl border border-cyan-400/30 bg-cyan-400 px-5 py-3 font-black text-slate-950 shadow-xl">
                    {toast}
                </div>
            )}

            <p className="font-bold text-cyan-300">Customer Area</p>
            <h1 className="mt-3 text-4xl font-black md:text-6xl">My Appointments</h1>

            <div className="mt-10 grid gap-5">
                {appointments.length === 0 ? (
                    <div className="rounded-[2rem] border border-white/10 bg-white/5 p-8 text-center">
                        <h2 className="text-2xl font-black">No appointments yet</h2>
                        <p className="mt-2 text-slate-400">Book your first appointment from the Booking page.</p>
                    </div>
                ) : (
                    appointments.map((item) => (
                        <div
                            key={item.id}
                            className="rounded-[2rem] border border-white/10 bg-white/5 p-6"
                        >
                            {editingId === item.id ? (
                                <div className="grid gap-4">
                                    <select
                                        value={editForm.service}
                                        onChange={(e) => setEditForm({ ...editForm, service: e.target.value })}
                                        className="rounded-2xl border border-white/10 bg-[#0d1b2d] px-5 py-4 text-white"
                                    >
                                        <option>Classic Haircut</option>
                                        <option>Beard Trim</option>
                                        <option>Royal Package</option>
                                        <option>Hair Styling</option>
                                        <option>Facial Care</option>
                                        <option>VIP Grooming</option>
                                    </select>

                                    <input
                                        type="date"
                                        min={new Date().toISOString().split("T")[0]}
                                        value={editForm.date}
                                        onChange={(e) => setEditForm({ ...editForm, date: e.target.value })}
                                        className="rounded-2xl border border-white/10 bg-[#0d1b2d] px-5 py-4 text-white"
                                    />

                                    <select
                                        value={editForm.time}
                                        onChange={(e) => setEditForm({ ...editForm, time: e.target.value })}
                                        className="rounded-2xl border border-white/10 bg-[#0d1b2d] px-5 py-4 text-white"
                                    >
                                        {times.map((time) => (
                                            <option key={time}>{time}</option>
                                        ))}
                                    </select>

                                    <div className="flex gap-3">
                                        <button
                                            onClick={saveEdit}
                                            className="rounded-full bg-cyan-400 px-5 py-2 font-black text-slate-950"
                                        >
                                            Save
                                        </button>

                                        <button
                                            onClick={() => setEditingId(null)}
                                            className="rounded-full border border-white/10 px-5 py-2 text-slate-300"
                                        >
                                            Cancel
                                        </button>
                                    </div>
                                </div>
                            ) : (
                                <div className="flex flex-col justify-between gap-5 md:flex-row md:items-center">
                                    <div>
                                        <h2 className="text-2xl font-black">{item.service}</h2>
                                        <p className="mt-2 text-slate-400">
                                            {item.date} • {item.time}
                                        </p>
                                        <p className="mt-1 text-sm text-slate-500">
                                            Customer: {item.name} • {item.phone}
                                        </p>
                                    </div>

                                    <div className="flex items-center gap-3">
                                        <span
                                            className={`rounded-full px-4 py-2 text-sm font-bold ${
                                                (item.status || "Confirmed") === "Confirmed"
                                                    ? "bg-green-400/10 text-green-400"
                                                    : (item.status === "Cancelled" 
                                                        ? "bg-red-400/10 text-red-400" 
                                                        : "bg-yellow-400/10 text-yellow-400")
                                            }`}
                                        >
                                            {item.status || "Confirmed"}
                                        </span>

                                        <button
                                            onClick={() => startEdit(item)}
                                            className="rounded-full border border-cyan-400 px-4 py-2 text-sm text-cyan-300 hover:bg-cyan-400/10"
                                        >
                                            Edit
                                        </button>

                                        <button
                                            onClick={() => deleteAppointment(item.id)}
                                            className="rounded-full border border-red-400 px-4 py-2 text-sm text-red-400 hover:bg-red-500/10"
                                        >
                                            Cancel
                                        </button>
                                    </div>
                                </div>
                            )}
                        </div>
                    ))
                )}
            </div>
        </main>
    );
}

export default MyAppointments;