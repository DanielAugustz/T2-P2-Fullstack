export default function Alert({ type = 'info', message, onClose }) {
  if (!message) return null;

  const styles = {
    success: 'border-green-400 bg-green-50 text-green-800',
    error: 'border-red-400 bg-red-50 text-red-800',
    info: 'border-blue-400 bg-blue-50 text-blue-800',
  };

  return (
    <div className={`border px-3 py-2 text-sm ${styles[type]}`} role="alert">
      {message}
      {onClose && (
        <button
          type="button"
          onClick={onClose}
          className="ml-2 text-xs underline"
          aria-label="Fechar"
        >
          fechar
        </button>
      )}
    </div>
  );
}
