import type { ArchitectureLayer } from "@/lib/types";
import { IllustrativeBadge } from "@/components/ui/primitives";

/** Simplified, illustrative layered architecture. Horizontal on desktop, vertical on mobile. */
export function LayerDiagram({ layers, caption }: { layers: ArchitectureLayer[]; caption: string }) {
  return (
    <figure className="my-8">
      <div className="relative overflow-hidden rounded-2xl border border-line bg-bg/50 p-5 sm:p-7">
        <div className="bg-grid absolute inset-0" aria-hidden />
        <div className="relative mb-5 flex justify-end">
          <IllustrativeBadge label="Illustrative diagram" />
        </div>
        <div className="relative flex flex-col items-stretch gap-3 md:flex-row md:items-center md:gap-0">
          {layers.map((layer, i) => (
            <div key={layer.label} className="contents">
              <div className="flex-1 rounded-xl border border-line bg-surface/80 p-4">
                <p className="font-mono text-[10px] tracking-[0.16em] text-faint uppercase">{layer.label}</p>
                <ul className="mt-3 space-y-2">
                  {layer.nodes.map((n) => (
                    <li key={n.name} className="rounded-lg border border-line-strong bg-bg/60 px-3 py-2.5">
                      <p className="text-sm font-medium text-fg">{n.name}</p>
                      <p className="font-mono text-[10.5px] text-muted">{n.detail}</p>
                    </li>
                  ))}
                </ul>
              </div>
              {i < layers.length - 1 && (
                <div className="flex shrink-0 items-center justify-center md:w-12" aria-hidden>
                  <svg className="h-8 w-4 md:h-4 md:w-12" viewBox="0 0 48 16" preserveAspectRatio="none">
                    <line x1="0" y1="8" x2="48" y2="8" stroke="var(--accent)" strokeWidth="1.5" className="flow-line hidden md:block" />
                  </svg>
                  <svg className="h-8 w-4 md:hidden" viewBox="0 0 16 32" preserveAspectRatio="none">
                    <line x1="8" y1="0" x2="8" y2="32" stroke="var(--accent)" strokeWidth="1.5" className="flow-line" />
                  </svg>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
      <figcaption className="mt-3 text-xs text-faint">{caption}</figcaption>
    </figure>
  );
}
