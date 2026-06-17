import Modal from "@/Components/Modal";
import ArticleForm from "@/Components/admin/posts/form/ArticleForm";

export default function CreateArticleModal({
    show,
    onClose,
    form,
    categories,
    categoryPicker,
    coverPreview,
    thumbPreview,
    onSubmit,
}) {
    return (
        <Modal show={show} onClose={onClose} maxWidth="2xl">
            <div className="p-6">
                <h3 className="text-lg font-serif font-semibold text-white border-b border-[#1C2333]/50 pb-3">Nuovo Articolo</h3>
                <p className="mt-2 text-sm text-slate-400">Compila i campi sottostanti per redigere o registrare un nuovo report geopolitico.</p>
                <ArticleForm
                    form={form}
                    categories={categories}
                    categoryPicker={categoryPicker}
                    coverPreview={coverPreview}
                    thumbPreview={thumbPreview}
                    idPrefix="create"
                    submitLabel="Salva"
                    onSubmit={onSubmit}
                    onCancel={onClose}
                />
            </div>
        </Modal>
    );
}
