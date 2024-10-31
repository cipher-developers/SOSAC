import Spinner from "./Spinner";

export const DashboardButton = ({
  loading,
  onClick,
  value,
  className, 
}: {
  loading: boolean;
  onClick: any;
  value: any;
  className?: string; 
}) => {
  return (
    <button
      onClick={onClick}
      disabled={loading}
      type="submit"
      className={`disabled:bg-slate-700 gap-3 mt-5 font-semibold flex items-center justify-center text-sm ${className}`} // Apply className here
    >
      {loading && <Spinner className="w-4 h-4" />}
      {loading ? "Processing" : value}
    </button>
  );
};

export default DashboardButton;
