import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/Components/ui/card";
import { ResponsiveContainer, AreaChart, Area, BarChart, Bar, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";
import { Activity, Cpu, Newspaper } from "lucide-react";

export default function DashboardCharts({ charts = {} }) {
    const [activeTab, setActiveTab] = useState("incoming");

    // 1. Acquisizione Giornaliera (7gg)
    const daysLabel = ["6gg fa", "5gg fa", "4gg fa", "3gg fa", "l'altro ieri", "ieri", "oggi"];
    const incomingData = (charts?.incoming_week || []).map((val, idx) => ({
        name: daysLabel[idx] || `${7 - idx}gg fa`,
        "News Acquisite": val,
    }));

    // 2. Esecuzioni Agenti (8 settimane)
    const agentData = (charts?.agent_runs || []).map((val, idx) => ({
        name: `Sett ${8 - idx}`,
        "Run Agenti": val,
    }));

    // 3. Articoli Pubblicati (8 settimane)
    const publishedData = (charts?.published_articles || []).map((val, idx) => ({
        name: `Sett ${8 - idx}`,
        "Articoli": val,
    }));

    const config = {
        incoming: {
            title: "Trend di Acquisizione Notizie",
            description: "Conteggio giornaliero degli articoli e delle fonti acquisite negli ultimi 7 giorni",
            Icon: Activity,
            color: "#6366F1", // Indigo
            gradientId: "colorIncoming",
            data: incomingData,
            dataKey: "News Acquisite",
            renderChart: (data, color, gradId, key) => (
                <AreaChart data={data} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                    <defs>
                        <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor={color} stopOpacity={0.2} />
                            <stop offset="95%" stopColor={color} stopOpacity={0.0} />
                        </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1E293B" opacity={0.5} vertical={false} />
                    <XAxis 
                        dataKey="name" 
                        axisLine={false} 
                        tickLine={false}
                        tick={{ fill: '#94A3B8', fontSize: 11 }}
                    />
                    <YAxis 
                        axisLine={false} 
                        tickLine={false}
                        tick={{ fill: '#94A3B8', fontSize: 11 }}
                    />
                    <Tooltip 
                        content={({ active, payload }) => {
                            if (active && payload && payload.length) {
                                return (
                                    <div className="border border-[#1C2333] bg-[#0E1116] p-3 rounded-lg shadow-xl text-xs">
                                        <p className="text-slate-400 font-medium mb-1">{payload[0].payload.name}</p>
                                        <p className="font-bold text-indigo-400">
                                            {payload[0].value} notizie
                                        </p>
                                    </div>
                                );
                            }
                            return null;
                        }}
                    />
                    <Area 
                        type="monotone" 
                        dataKey={key} 
                        stroke={color} 
                        strokeWidth={2}
                        fillOpacity={1} 
                        fill={`url(#${gradId})`} 
                    />
                </AreaChart>
            )
        },
        agents: {
            title: "Attività degli Agenti AI",
            description: "Analisi delle esecuzioni completate dai workflow AI nelle ultime 8 settimane",
            Icon: Cpu,
            color: "#A78BFA", // Violet/Purple
            data: agentData,
            dataKey: "Run Agenti",
            renderChart: (data, color, gradId, key) => (
                <BarChart data={data} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1E293B" opacity={0.5} vertical={false} />
                    <XAxis 
                        dataKey="name" 
                        axisLine={false} 
                        tickLine={false}
                        tick={{ fill: '#94A3B8', fontSize: 11 }}
                    />
                    <YAxis 
                        axisLine={false} 
                        tickLine={false}
                        tick={{ fill: '#94A3B8', fontSize: 11 }}
                    />
                    <Tooltip 
                        content={({ active, payload }) => {
                            if (active && payload && payload.length) {
                                return (
                                    <div className="border border-[#1C2333] bg-[#0E1116] p-3 rounded-lg shadow-xl text-xs">
                                        <p className="text-slate-400 font-medium mb-1">{payload[0].payload.name}</p>
                                        <p className="font-bold text-[#A78BFA]">
                                            {payload[0].value} run completati
                                        </p>
                                    </div>
                                );
                            }
                            return null;
                        }}
                    />
                    <Bar 
                        dataKey={key} 
                        fill={color} 
                        radius={[4, 4, 0, 0]}
                        maxBarSize={45}
                    />
                </BarChart>
            )
        },
        published: {
            title: "Articoli Pubblicati",
            description: "Volume cumulativo di report e dossier caricati e pubblicati sul blog (ultime 8 settimane)",
            Icon: Newspaper,
            color: "#10B981", // Emerald
            gradientId: "colorPublished",
            data: publishedData,
            dataKey: "Articoli",
            renderChart: (data, color, gradId, key) => (
                <LineChart data={data} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1E293B" opacity={0.5} vertical={false} />
                    <XAxis 
                        dataKey="name" 
                        axisLine={false} 
                        tickLine={false}
                        tick={{ fill: '#94A3B8', fontSize: 11 }}
                    />
                    <YAxis 
                        axisLine={false} 
                        tickLine={false}
                        tick={{ fill: '#94A3B8', fontSize: 11 }}
                    />
                    <Tooltip 
                        content={({ active, payload }) => {
                            if (active && payload && payload.length) {
                                return (
                                    <div className="border border-[#1C2333] bg-[#0E1116] p-3 rounded-lg shadow-xl text-xs">
                                        <p className="text-slate-400 font-medium mb-1">{payload[0].payload.name}</p>
                                        <p className="font-bold text-emerald-400">
                                            {payload[0].value} articoli pubblicati
                                        </p>
                                    </div>
                                );
                            }
                            return null;
                        }}
                    />
                    <Line 
                        type="monotone" 
                        dataKey={key} 
                        stroke={color} 
                        strokeWidth={2.5}
                        dot={{ r: 4, strokeWidth: 1.5, fill: "#131823" }}
                        activeDot={{ r: 6 }}
                    />
                </LineChart>
            )
        }
    };

    const current = config[activeTab];

    return (
        <Card className="shadow-lg border-[#1C2333]">
            <CardHeader className="flex flex-col md:flex-row md:items-center md:justify-between pb-4 border-b border-[#1C2333] gap-4">
                <div className="space-y-1">
                    <CardTitle className="flex items-center gap-2 text-white">
                        <current.Icon className="h-5 w-5" style={{ color: current.color }} />
                        {current.title}
                    </CardTitle>
                    <CardDescription>{current.description}</CardDescription>
                </div>
                
                {/* Tab Selector */}
                <div className="flex bg-[#111622] border border-[#1C2333] p-1 rounded-lg self-start md:self-center">
                    {[
                        { id: "incoming", label: "Acquisizione" },
                        { id: "agents", label: "Agenti AI" },
                        { id: "published", label: "Pubblicazioni" },
                    ].map((tab) => {
                        const isActive = activeTab === tab.id;
                        return (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id)}
                                className={`text-xs font-semibold px-3 py-1.5 rounded-md transition duration-150 ${
                                    isActive
                                        ? "bg-[#1C2333] text-white shadow-sm"
                                        : "text-slate-400 hover:text-white"
                                }`}
                            >
                                {tab.label}
                            </button>
                        );
                    })}
                </div>
            </CardHeader>
            <CardContent className="pt-6">
                <div className="h-[300px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        {current.renderChart(current.data, current.color, current.gradientId, current.dataKey)}
                    </ResponsiveContainer>
                </div>
            </CardContent>
        </Card>
    );
}
