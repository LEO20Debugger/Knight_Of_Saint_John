import Link from "next/link";

interface BrandProps {
  onClick?: () => void;
}

export function Brand({ onClick }: BrandProps) {
  return (
    <Link
      className="brand"
      href="/"
      aria-label="Knights of St. John International — Commandery 1016 & Laux 881, home"
      onClick={onClick}
    >
      <span className="brand-mark" aria-hidden="true">
        <img
          src="/images/logo.webp"
          alt=""
          width={52}
          height={52}
          fetchPriority="high"
          decoding="async"
        />
      </span>
      <span className="brand-text">
        <strong>Knights of St. John</strong>
        <span>Commandery 1016 · Laux 881</span>
      </span>
    </Link>
  );
}
