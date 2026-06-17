import TensionsTableRow from "@/Components/admin/tensions/TensionsTableRow";

export default function TensionsTable({ tensions = [], onEdit, onDelete }) {
    return (
        <div className="overflow-x-auto rounded-xl border border-[#1C2333] bg-[#0E1116] mt-4">
            <table className="min-w-full text-sm divide-y divide-[#1C2333]">
                <thead className="bg-[#111622] text-slate-400 font-mono text-xs uppercase tracking-wider">
                    <tr className="text-left">
                        <th className="py-3 px-6 font-semibold">Regione</th>
                        <th className="py-3 px-6 font-semibold">Risk Score</th>
                        <th className="py-3 px-6 font-semibold">Trend</th>
                        <th className="py-3 px-6 font-semibold">Stato / Label</th>
                        <th className="py-3 px-6 font-semibold">Articolo di Riferimento</th>
                        <th className="py-3 px-6 text-right font-semibold">Azioni</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-[#1C2333]/50">
                    {tensions.length === 0 && (
                        <tr>
                            <td colSpan="6" className="py-8 text-center text-slate-400 font-medium">
                                Nessuna tensione monitorata al momento.
                            </td>
                        </tr>
                    )}
                    {tensions.map((tension) => (
                        <TensionsTableRow
                            key={tension.id}
                            tension={tension}
                            onEdit={onEdit}
                            onDelete={onDelete}
                        />
                    ))}
                </tbody>
            </table>
        </div>
    );
}
