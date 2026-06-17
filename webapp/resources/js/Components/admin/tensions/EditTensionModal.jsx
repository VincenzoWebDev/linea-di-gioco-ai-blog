import Modal from "@/Components/Modal";
import TensionForm from "@/Components/admin/tensions/form/TensionForm";

export default function EditTensionModal({
    show,
    onClose,
    form,
    articles,
    onSubmit,
}) {
    return (
        <Modal show={show} onClose={onClose} maxWidth="2xl">
            <div className="p-6">
                <h3 className="text-lg font-serif font-semibold text-white border-b border-[#1C2333]/50 pb-3">Modifica Tensione</h3>
                <p className="mt-2 text-sm text-slate-400">
                    Aggiorna i dati mostrati nella barra tensioni e nell'osservatorio geopolitico tattico.
                </p>
                <TensionForm
                    form={form}
                    articles={articles}
                    submitLabel="Aggiorna"
                    onSubmit={onSubmit}
                    onCancel={onClose}
                />
            </div>
        </Modal>
    );
}
