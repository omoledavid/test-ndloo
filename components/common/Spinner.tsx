import clsx from "clsx";

interface SpinnerProps {
  size?: "small" | "large";
  colored?: boolean;
}

const Spinner = ({ size = "small", colored = true }: SpinnerProps) => {
  return (
    <div
      className={clsx(
        "animate-spin inline-block  border-3 border-current border-t-transparent rounded-full ",
        size === "large" ? "size-12" : "size-6",
        colored ? "text-[#FFBCFF]" : "text-white"
      )}
      role="status"
      aria-label="loading"
    >
      <span className="sr-only">Loading...</span>
    </div>
  );
};

export default Spinner;
