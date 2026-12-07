import type { AnchorHTMLAttributes, MouseEvent, ReactNode } from "react";

export const navigationStartEvent = "futurvion:navigation-start";

type LinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string;
  children?: ReactNode;
};

export default function Link({ href, children, onClick, ...props }: LinkProps) {
  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event);
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey ||
        event.shiftKey || event.altKey || props.download || (props.target && props.target !== "_self")) return;

    const destination = new URL(href, window.location.href);
    if (destination.origin !== window.location.origin ||
        destination.pathname + destination.search === window.location.pathname + window.location.search) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    event.preventDefault();
    const label = (event.currentTarget.getAttribute("aria-label") || event.currentTarget.textContent || "the next page").trim().slice(0, 48);
    window.dispatchEvent(new CustomEvent(navigationStartEvent, { detail: label }));

    window.setTimeout(() => window.location.assign(destination.href), 160);
  };

  return <a href={href} {...props} onClick={handleClick}>{children}</a>;
}
