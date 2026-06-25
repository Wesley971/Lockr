import NotificationCenter from "../components/notification/NotificationCenter";

export default function NotificationPage() {
    return (
        <main className="min-w-0 bg-surface-primary text-white">
            <div className="px-4 py-4 sm:px-6 sm:py-6 lg:px-10 lg:py-10">
                <div className="flex flex-col gap-8">
                    <header>
                        <p className="text-[11px] font-semibold tracking-[0.22em] uppercase text-aurora mb-1.5">
                            Activité
                        </p>
                        <h1
                            className="text-2xl font-bold tracking-tight sm:text-3xl lg:text-4xl text-[#FBFDFE] font-display"
                        >
                            Notifications
                        </h1>
                    </header>

                    <section
                        className="rounded-[22px] border p-5 sm:p-8"
                        style={{
                            background: "linear-gradient(160deg,rgba(255,255,255,0.055),rgba(255,255,255,0.015))",
                            borderColor: "rgba(91,230,240,0.10)",
                            backdropFilter: "blur(24px)",
                            boxShadow: "0 0 50px rgba(91,230,240,0.06)",
                        }}
                    >
                        <NotificationCenter />
                    </section>
                </div>
            </div>
        </main>
    );
}
