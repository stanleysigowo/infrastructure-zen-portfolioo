import React from "react";

type DiagramProps = {
  title: string;
  subtitle?: string;
  imageSrc: string; // e.g. "/images/network-topology.png"
  alt: string;
  tags?: string[];
  note?: string;
  hrefFull?: string;
};

export function DiagramFigure({
  title,
  subtitle,
  imageSrc,
  alt,
  tags = [],
  note,
  hrefFull,
}: DiagramProps) {
  const Wrapper: React.FC<React.PropsWithChildren> = ({ children }) =>
    hrefFull ? (
      <a
        href={hrefFull}
        target="_blank"
        rel="noreferrer"
        className="group block"
        aria-label={`Open full diagram: ${title}`}
      >
        {children}
      </a>
    ) : (
      <div className="block">{children}</div>
    );

  return (
    <section className="mt-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="text-base font-semibold tracking-tight">{title}</h3>
          {subtitle ? (
            <p className="mt-1 text-sm text-muted-foreground">{subtitle}</p>
          ) : null}
        </div>

        {hrefFull ? (
          <span className="hidden sm:inline-flex text-xs text-muted-foreground group-hover:text-foreground transition">
            View full →
          </span>
        ) : null}
      </div>

      <Wrapper>
        <div className="mt-3 overflow-hidden rounded-2xl border bg-background/40 shadow-sm">
          <div className="relative">
            <img
              src={imageSrc}
              alt={alt}
              loading="lazy"
              className="w-full object-contain"
            />
            {hrefFull ? (
              <div className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition">
                <div className="absolute inset-0 bg-gradient-to-t from-background/70 via-background/10 to-transparent" />
                <div className="absolute bottom-3 right-3 rounded-xl border bg-background/70 px-3 py-1.5 text-xs text-foreground shadow-sm">
                  Open full size
                </div>
              </div>
            ) : null}
          </div>

          {(tags.length || note) ? (
            <div className="px-4 py-3 border-t">
              {tags.length ? (
                <div className="flex flex-wrap gap-2">
                  {tags.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border px-2.5 py-1 text-xs text-muted-foreground"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              ) : null}

              {note ? (
                <p className="mt-3 text-sm text-muted-foreground">{note}</p>
              ) : null}
            </div>
          ) : null}
        </div>
      </Wrapper>
    </section>
  );
}

type MiniDiagramProps = {
  imageSrc: string;
  alt: string;
  hrefFull?: string;
};

export function MiniDiagram({ imageSrc, alt, hrefFull }: MiniDiagramProps) {
  const Inner = (
    <div className="mt-4 overflow-hidden rounded-2xl border bg-background/40 shadow-sm">
      <img
        src={imageSrc}
        alt={alt}
        loading="lazy"
        className="h-40 w-full object-cover"
      />
    </div>
  );

  if (!hrefFull) return Inner;

  return (
    <a
      href={hrefFull}
      target="_blank"
      rel="noreferrer"
      className="group block"
      aria-label="Open diagram full size"
    >
      {Inner}
      <div className="mt-2 text-xs text-muted-foreground group-hover:text-foreground transition">
        View diagram →
      </div>
    </a>
  );
}
