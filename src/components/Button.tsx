import { ArrowRight } from "lucide-react";
import Link from "@/components/SiteLink";

type ButtonProps = {
  href?: string;
  onClick?: () => void;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "light";
  size?: "sm" | "lg";
  className?: string;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
};

export default function Button({
  href, onClick, children, variant = "primary", size = "lg",
  className = "", type = "button", disabled,
}: ButtonProps) {
  const classes = [
    "action-button",
    variant === "secondary" ? "action-outline" : "",
    size === "sm" ? "text-sm" : "",
    className,
  ].join(" ");
  const content = <>{children}<ArrowRight size={18} aria-hidden="true" /></>;
  return href ? (
    <Link href={href} className={classes} onClick={onClick}>{content}</Link>
  ) : (
    <button type={type} className={classes} disabled={disabled} onClick={onClick}>{content}</button>
  );
}
