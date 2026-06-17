import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head } from "@inertiajs/react";
import DashboardHero from "@/Components/admin/dashboard/DashboardHero";
import StatGrid from "@/Components/admin/dashboard/StatGrid";
import DashboardCharts from "@/Components/admin/dashboard/DashboardCharts";
import PipelineSummary from "@/Components/admin/dashboard/PipelineSummary";
import QueueCard from "@/Components/admin/dashboard/QueueCard";
import RecentIncomingCard from "@/Components/admin/dashboard/RecentIncomingCard";
import TensionsCard from "@/Components/admin/dashboard/TensionsCard";

export default function Dashboard({
    auth,
    stats = [],
    overview = {},
    charts = {},
    pipeline = {},
    content = {},
    tensions = {},
}) {
    return (
        <AuthenticatedLayout
            user={auth.user}
            header={
                <h2 className="text-xl font-semibold leading-tight text-white font-serif">
                    Pannello di Controllo
                </h2>
            }
        >
            <Head title="Control Panel - Dashboard" />

            <div className="py-6 space-y-8">
                {/* Hero / Benvenuto */}
                <DashboardHero overview={overview} />

                {/* Contatori / Metriche Principali */}
                <StatGrid stats={stats} />

                {/* Grafici Operativi Interattivi */}
                <DashboardCharts charts={charts} />

                {/* Sommario Pipeline & Articoli */}
                <PipelineSummary pipeline={pipeline} content={content} />

                {/* Sezione Operativa a due colonne */}
                <div className="grid gap-6 lg:grid-cols-2">
                    <QueueCard pendingByQueue={pipeline.pending_by_queue} />
                    <RecentIncomingCard items={pipeline.recent_incoming} />
                </div>

                {/* Hotspot Tensioni Geopolitiche */}
                <TensionsCard tensions={tensions} />
            </div>
        </AuthenticatedLayout>
    );
}
