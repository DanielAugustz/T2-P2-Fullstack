export default function Modal({ open, title, onClose, children }) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 p-4">
      <div className="w-full max-w-md border border-gray-300 bg-white p-4">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-medium">{title}</h2>
          <button type="button" onClick={onClose} className="text-sm text-gray-500 hover:text-gray-800">
            Fechar
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}
