
function Dialog({
  isOpen,
  title = "Confirmation",
  children,
  onClose,
  onConfirm,
  confirmText = "Confirm",
  cancelText = "Cancel"
}) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">

      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="dialog-title"
        className="w-full max-w-md rounded-xl bg-white p-6 shadow-xl"
      >

        <h2
          id="dialog-title"
          className="text-xl font-bold text-gray-900"
        >
          {title}
        </h2>

        <div className="mt-4 text-gray-600">
          {children}
        </div>

        <div className="mt-6 flex justify-end gap-3">

          <button
            onClick={onClose}
            className="rounded-lg bg-gray-200 px-4 py-2 hover:bg-gray-300"
          >
            {cancelText}
          </button>

          <button
            onClick={onConfirm}
            className="rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
          >
            {confirmText}
          </button>

        </div>

      </div>
    </div>
  );
}

export default Dialog;
