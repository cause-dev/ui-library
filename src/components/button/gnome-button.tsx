import React from "react";
import clsx from "clsx";

const variants = {
  primary: "bg-indigo-600 text-white outline-indigo-600",
  secondary:
    "bg-white text-gray-800 outline-2 outline-gray-300 hover:outline-4",
  ghost: "text-gray-700 hover:bg-gray-100",
};

const sizes = {
  sm: "px-3 py-1.5 text-sm rounded-md",
  md: "px-4 py-2 text-sm rounded-lg",
  lg: "text-base",
};

type GnomeButtonProps = React.ComponentPropsWithoutRef<"button"> & {
  variant?: keyof typeof variants;
  size?: keyof typeof sizes;
};

export const GnomeButton = ({
  children,
  variant = "primary",
  size = "md",
  className,
  ...props
}: GnomeButtonProps) => {
  return (
    <button
      {...props}
      className={clsx(
        "transition-outline flex w-fit min-w-16 cursor-pointer items-center justify-center gap-[0.4em] rounded-full px-8 py-[0.6rem] font-semibold whitespace-nowrap outline-0 duration-200 ease-[cubic-bezier(.17,.89,.32,1.28)] hover:outline-2",
        variants[variant],
        sizes[size],
        className,
      )}
    >
      {children}
    </button>
  );
};
