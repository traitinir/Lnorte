import type { AnchorHTMLAttributes, ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";

type ActionVariant = "primary" | "secondary" | "ghost" | "whatsapp" | "plan";

type ActionLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string;
  children: ReactNode;
  variant?: ActionVariant;
  external?: boolean;
  leadingIcon?: ReactNode;
  trailingIcon?: ReactNode;
  hideExternalHint?: boolean;
};

export function ActionLink({
  href,
  children,
  variant = "primary",
  external,
  leadingIcon,
  trailingIcon,
  hideExternalHint = false,
  className = "",
  ...props
}: ActionLinkProps) {
  const isExternal = external ?? /^(https?:)?\/\//.test(href);

  return (
    <a
      href={href}
      className={`action-link action-link--${variant} ${className}`.trim()}
      {...(isExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      {...props}
    >
      <span className="action-link__glow" aria-hidden="true" />
      {leadingIcon ? (
        <span className="action-link__leading" aria-hidden="true">
          {leadingIcon}
        </span>
      ) : null}
      <span className="action-link__label">{children}</span>
      <span className="action-link__trailing" aria-hidden="true">
        {trailingIcon ?? <ArrowUpRight size={17} strokeWidth={2} />}
      </span>
      {isExternal && !hideExternalHint ? (
        <span className="sr-only">Se abre en WhatsApp en una pestaña nueva.</span>
      ) : null}
    </a>
  );
}
