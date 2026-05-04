import { useNavigate } from "react-router-dom";
import * as Icons from "lucide-react";

const defaultServices = [
    { iconName: "Scissors", title: "Classic Haircut", price: "40 SAR", time: "30 min" },
    { iconName: "CircleDot", title: "Beard Trim", price: "25 SAR", time: "20 min" },
    { iconName: "Crown", title: "Royal Package", price: "90 SAR", time: "60 min" },
    { iconName: "Brush", title: "Hair Styling", price: "35 SAR", time: "25 min" },
    { iconName: "Sparkles", title: "Facial Care", price: "50 SAR", time: "35 min" },
    { iconName: "Star", title: "VIP Grooming", price: "120 SAR", time: "75 min" },
];

function Services() {
    const navigate = useNavigate();
    const services = JSON.parse(localStorage.getItem("services")) || defaultServices;

    const handleBook = (service) => {
        navigate("/booking", { state: { service } });
    };

    return (
        <main className="mx-auto max-w-7xl px-6 py-16">
            <div className="mb-12 text-center">
                <p className="font-bold text-cyan-300">Our Services</p>
                <h1 className="mt-3 text-4xl font-black md:text-6xl">Choose Your Style</h1>
                <p className="mx-auto mt-5 max-w-2xl text-slate-400">
                    Clean, modern, and fast services with easy appointment booking.
                </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {services.map(({ iconName, title, price, time }) => {
                    const Icon = Icons[iconName] || Icons.Star;
                    return (
                        <div
                            key={title}
                            className="group rounded-[2rem] border border-white/10 bg-white/5 p-7 transition hover:-translate-y-2 hover:border-cyan-400/50 hover:bg-cyan-400/10"
                        >
                            <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-3xl bg-cyan-400 text-slate-950">
                                <Icon size={30} />
                            </div>
                        <h2 className="text-2xl font-black">{title}</h2>
                        <p className="mt-3 text-slate-400">Professional barber service with premium care.</p>

                        <div className="mt-6 flex items-center justify-between">
                            <div>
                                <p className="text-2xl font-black text-cyan-300">{price}</p>
                                <p className="text-sm text-slate-500">{time}</p>
                            </div>
                            <button
                                onClick={() => handleBook(title)}
                                className="rounded-full bg-white/10 px-5 py-3 text-sm font-bold transition group-hover:bg-cyan-400 group-hover:text-slate-950"
                            >
                                Book
                            </button>
                        </div>
                    </div>
                    );
                })}
            </div>
        </main>
    );
}

export default Services;