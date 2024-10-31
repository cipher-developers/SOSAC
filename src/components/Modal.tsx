import ReactModal from "react-modal";

interface MyNewModalBoxProps {
  closeModal: () => void; // Defines closeModal as a function that returns void
  children: React.ReactNode; // Defines children as React nodes
}

export const MyNewModalBox: React.FC<MyNewModalBoxProps> = ({
  closeModal,
  children,
}) => {
  return (
    <ReactModal
      isOpen={true}
      onRequestClose={closeModal}
      className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white p-4 w-[400px] rounded-xl"
      overlayClassName="fixed inset-0 bg-black bg-opacity-50"
      contentLabel="Modal"
    >
      <div className="p-4">{children}</div>
    </ReactModal>
  );
};