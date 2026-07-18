export const Modal = ({ children, isOpen = false }) => {
  if (!isOpen) return null;

  return (
    <div aria-modal="true" className="fixed inset-0 grid place-items-center p-4" role="dialog">
      <div className="w-full max-w-lg rounded-lg bg-white p-6">{children}</div>
    </div>
  );
};
