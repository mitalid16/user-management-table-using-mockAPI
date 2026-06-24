interface Props {
  onConfirm: () => void;
  onCancel: () => void;
}

const ConfirmModal = ({
  onConfirm,
  onCancel,
}: Props) => {
  return (
    <div className="fixed inset-0 bg-black/40 flex justify-center items-center">
      <div className="bg-white p-8 rounded-lg">
        <h2 className="text-xl font-bold">
          Delete User?
        </h2>

        <p className="my-4">
          This action cannot be undone.
        </p>

        <div className="flex gap-4">
          <button
            onClick={onCancel}
            className="border px-4 py-2"
          >
            Cancel
          </button>

          <button
            onClick={onConfirm}
            className="bg-red-500 text-white px-4 py-2"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmModal;