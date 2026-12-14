type LogoMarkProps = {
  className?: string;
};

export function LogoMark({ className = "" }: LogoMarkProps) {
  return (
    <img
      src="/brand/lnorte-mark.png"
      alt=""
      width={640}
      height={533}
      className={`logo-mark ${className}`.trim()}
      decoding="async"
      loading="lazy"
      aria-hidden="true"
    />
  );
}

type LogoProps = {
  className?: string;
};

export function Logo({ className = "" }: LogoProps) {
  return (
    <span className={`brand-logo ${className}`.trim()}>
      <img
        src="/brand/lnorte-logo.png"
        alt="LNORTE S.A.S. Telecomunicaciones"
        width={720}
        height={199}
        className="brand-logo__image"
        decoding="async"
        fetchPriority="high"
      />
    </span>
  );
}
