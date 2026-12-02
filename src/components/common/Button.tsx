import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";

interface ButtonProps {
  children: ReactNode;
  href?: string;
  variant?: "light" | "outline";
}

const Button = ({
  children,
  href = "#",
  variant = "light",
}: ButtonProps) => {
  return (
    <a
      href={href}
      className={`button button--${variant}`}
    >
      <span>{children}</span>
      <ArrowUpRight size={17} />
    </a>
  );
};

export default Button;