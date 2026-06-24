interface Props {
  title: string;
  children: React.ReactNode;
  onClose: () => void;
}

const UserModal = ({
  title,
  children,
  onClose,
}: Props) => {
  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
      <div className="bg-white rounded-lg p-6 w-[700px]">
        <div className="flex justify-between mb-4">
          <h2>{title}</h2>

          <button onClick={onClose}>✕</button>
        </div>

        {children}
      </div>
    </div>
  );
};

export default UserModal;