import Link from "next/link";

import { SectionLabel } from "@/components/docs";
import { GUIDES } from "@/lib/guias";

/**
 * Lista de todos os guias. Fica na home para que cada artigo esteja a um clique
 * da página principal: sem isso, parte dos guias só recebia link do hub /guias
 * e de poucos artigos.
 */
export function GuidesSection() {
  return (
    <section aria-label="Guias técnicos" className="space-y-4">
      <SectionLabel>Guias técnicos</SectionLabel>
      <ul className="list-disc space-y-2 pl-5 text-sm text-muted-foreground">
        {GUIDES.map((guide) => (
          <li key={guide.slug}>
            <Link
              href={`/guias/${guide.slug}`}
              className="underline-offset-4 hover:text-foreground hover:underline"
            >
              {guide.title}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
