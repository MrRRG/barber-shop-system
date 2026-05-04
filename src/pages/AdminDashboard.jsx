import { useEffect, useState } from "react";
import { CalendarCheck, Users, Scissors, Star } from "lucide-react";

function AdminDashboard() {
    const [appointments, setAppointments] = useState([]);
    const [stats, setStats] = useState({
        appointments: 0,
        customers: 0,
        services: 0,
    });
    const [showModal, setShowModal] = useState(false);
    const [newService, setNewService] = useState({ title: "", price: "", time: "" });
    const [servicesList, setServicesList] = useState([]);
    const [editingIndex, setEditingIndex] = useState(null);

    useEffect(() => {
        const data = JSON.parse(localStorage.getItem("appointments")) || [];
        const uniqueCustomers = new Set(data.map((item) => item.user));

        const defaultServices = [
            { iconName: "Scissors", title: "Classic Haircut", price: "40 SAR", time: "30 min" },
            { iconName: "CircleDot", title: "Beard Trim", price: "25 SAR", time: "20 min" },
            { iconName: "Crown", title: "Royal Package", price: "90 SAR", time: "60 min" },
            { iconName: "Brush", title: "Hair Styling", price: "35 SAR", time: "25 min" },
            { iconName: "Sparkles", title: "Facial Care", price: "50 SAR", time: "35 min" },
            { iconName: "Star", title: "VIP Grooming", price: "120 SAR", time: "75 min" },
        ];
        const existingServices = JSON.parse(localStorage.getItem("services")) || defaultServices;
        setServicesList(existingServices);

        setStats({
            appointments: data.length,
            customers: uniqueCustomers.size,
            services: existingServices.length,
        });

        setAppointments(data);
    }, []);

    const updateStatus = (index, newStatus) => {
        const updated = [...appointments];
        updated[index].status = newStatus;

        setAppointments(updated);
        localStorage.setItem("appointments", JSON.stringify(updated));
    };

    const handleDeleteService = (index) => {
        if (!confirm("Are you sure you want to delete this service?")) return;
        const updated = servicesList.filter((_, i) => i !== index);
        setServicesList(updated);
        localStorage.setItem("services", JSON.stringify(updated));
        window.location.reload();
    };

    const handleEditService = (index) => {
        setEditingIndex(index);
        setNewService(servicesList[index]);
        setShowModal(true);
    };

    const openAddModal = () => {
        setEditingIndex(null);
        setNewService({ title: "", price: "", time: "" });
        setShowModal(true);
    };

    const statsArray = [
        { icon: CalendarCheck, label: "Appointments", value: stats.appointments },
        { icon: Users, label: "Customers", value: stats.customers },
        { icon: Scissors, label: "Services", value: stats.services },
        { icon: Star, label: "Reviews", value: "4.8" },
    ];

    return (
        <main className="mx-auto max-w-7xl px-6 py-16">
            <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
                <div>
                    <p className="font-bold text-cyan-300">Admin Area</p>
                    <h1 className="mt-3 text-4xl font-black md:text-6xl">Barber Dashboard</h1>
                </div>

                <button onClick={openAddModal} className="rounded-2xl bg-cyan-400 px-6 py-4 font-black text-slate-950">
                    Add Service
                </button>
            </div>

            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {statsArray.map(({ icon: Icon, label, value }) => (
                    <div key={label} className="rounded-[2rem] border border-white/10 bg-white/5 p-6">
                        <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-400 text-slate-950">
                            <Icon />
                        </div>
                        <h2 className="text-4xl font-black">{value}</h2>
                        <p className="mt-2 text-slate-400">{label}</p>
                    </div>
                ))}
            </div>

            <div className="mt-10 rounded-[2rem] border border-white/10 bg-white/5 p-6">
                <h2 className="mb-6 text-2xl font-black">Latest Appointments</h2>

                <div className="space-y-4">
                    {appointments.length === 0 ? (
                        <p className="text-slate-400">No appointments yet.</p>
                    ) : (
                        appointments.map((item, index) => (
                            <div
                                key={item.id || index}
                                className="flex items-center justify-between rounded-2xl border border-white/10 bg-[#0d1b2d] p-5"
                            >
                                <div>
                                    <h2 className="text-lg font-bold">{item.service}</h2>
                                    <p className="text-slate-400">
                                        {item.date} • {item.time}
                                    </p>
                                    <p className="text-sm text-slate-500">
                                        {item.user} • {item.phone}
                                    </p>
                                </div>

                                <div className="flex flex-col gap-2 sm:flex-row">
                                    <button
                                        onClick={() => updateStatus(index, "Confirmed")}
                                        className={`rounded-full px-3 py-1 text-sm font-bold transition ${
                                            item.status === "Confirmed"
                                                ? "bg-green-500 text-slate-950"
                                                : "bg-green-500/10 text-green-400 hover:bg-green-500/20"
                                        }`}
                                    >
                                        Confirm
                                    </button>

                                    <button
                                        onClick={() => updateStatus(index, "Waiting")}
                                        className={`rounded-full px-3 py-1 text-sm font-bold transition ${
                                            item.status === "Waiting"
                                                ? "bg-yellow-500 text-slate-950"
                                                : "bg-yellow-500/10 text-yellow-400 hover:bg-yellow-500/20"
                                        }`}
                                    >
                                        Waiting
                                    </button>

                                    <button
                                        onClick={() => updateStatus(index, "Cancelled")}
                                        className={`rounded-full px-3 py-1 text-sm font-bold transition ${
                                            item.status === "Cancelled"
                                                ? "bg-red-500 text-white"
                                                : "bg-red-500/10 text-red-400 hover:bg-red-500/20"
                                        }`}
                                    >
                                        Cancel
                                    </button>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </div>

            <div className="mt-10 rounded-[2rem] border border-white/10 bg-white/5 p-6">
                <h2 className="mb-6 text-2xl font-black">Manage Services</h2>
                <div className="space-y-4">
                    {servicesList.map((svc, index) => (
                        <div key={index} className="flex items-center justify-between rounded-2xl border border-white/10 bg-[#0d1b2d] p-5">
                            <div>
                                <h2 className="text-lg font-bold">{svc.title}</h2>
                                <p className="text-slate-400">{svc.price} • {svc.time}</p>
                            </div>
                            <div className="flex gap-2">
                                <button
                                    onClick={() => handleEditService(index)}
                                    className="rounded-full bg-cyan-500/10 px-4 py-2 text-sm font-bold text-cyan-400 hover:bg-cyan-500/20 transition"
                                >
                                    Edit
                                </button>
                                <button
                                    onClick={() => handleDeleteService(index)}
                                    className="rounded-full bg-red-500/10 px-4 py-2 text-sm font-bold text-red-400 hover:bg-red-500/20 transition"
                                >
                                    Delete
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {showModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
                    <div className="w-[350px] rounded-2xl border border-white/10 bg-[#1e293b] p-6">
                        <h2 className="mb-4 text-xl font-bold">{editingIndex !== null ? "Edit Service" : "Add New Service"}</h2>

                        <input
                            type="text"
                            placeholder="Service name"
                            value={newService.title}
                            onChange={(e) => setNewService({ ...newService, title: e.target.value })}
                            className="mb-3 w-full rounded-lg border border-white/10 bg-white/5 p-3 outline-none focus:border-cyan-400"
                        />

                        <input
                            type="text"
                            placeholder="Price (e.g., 50 SAR)"
                            value={newService.price}
                            onChange={(e) => setNewService({ ...newService, price: e.target.value })}
                            className="mb-3 w-full rounded-lg border border-white/10 bg-white/5 p-3 outline-none focus:border-cyan-400"
                        />

                        <input
                            type="text"
                            placeholder="Duration (e.g., 30 min)"
                            value={newService.time}
                            onChange={(e) => setNewService({ ...newService, time: e.target.value })}
                            className="w-full rounded-lg border border-white/10 bg-white/5 p-3 outline-none focus:border-cyan-400"
                        />

                        <div className="mt-5 flex justify-end gap-2">
                            <button
                                onClick={() => setShowModal(false)}
                                className="rounded-lg bg-white/10 px-4 py-2 hover:bg-white/20 transition"
                            >
                                Cancel
                            </button>

                            <button
                                onClick={() => {
                                    if (!newService.title) return;

                                    const updated = [...servicesList];
                                    if (editingIndex !== null) {
                                        updated[editingIndex] = { ...newService, iconName: updated[editingIndex].iconName || "Star" };
                                    } else {
                                        updated.push({ ...newService, iconName: "Star" });
                                    }

                                    localStorage.setItem("services", JSON.stringify(updated));

                                    setShowModal(false);
                                    setNewService({ title: "", price: "", time: "" });
                                    setEditingIndex(null);
                                    window.location.reload();
                                }}
                                className="rounded-lg bg-cyan-500 px-4 py-2 font-bold text-black hover:bg-cyan-400 transition"
                            >
                                {editingIndex !== null ? "Save" : "Add"}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </main>
    );
}

export default AdminDashboard;