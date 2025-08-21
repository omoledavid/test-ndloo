import clsx from "clsx";
import Spinner from "./Spinner";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  loading?: boolean;
  disabled?: boolean;
}

export default function Button(props: ButtonProps) {
  const { loading, className, disabled, children, onClick, ...rest } = props;

  return (
    <button
      onClick={onClick}
      disabled={loading || disabled}
      className={clsx(
        "rounded-lg cursor-pointer inline-flex items-center justify-center text-sm mt-4 text-dark font-medium bg-gradient-to-r from-[#FF0000] to-[#FF6600] disabled:opacity-50 hover:opacity-80 w-full py-[14px] transition-opacity  disabled:pointer-events-none",
        className
      )}
      {...rest}
    >
      <div className="flex items-center">
        {loading ? <Spinner /> : children}
      </div>
    </button>
  );
}
