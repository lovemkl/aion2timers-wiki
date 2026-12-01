import type { Metadata } from "next";
import Link from "next/link";
import { getAllContentPaths, getContent, type ContentData } from "@/lib/content";
import { NAVIGATION_CONFIG } from "@/config/navigation";
import { getTranslations } from "next-intl/server";
import { localizeHref } from "@/components/site";
import { routing, type Locale } from "@/i18n/routing";
import en from "@/locales/en.json";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://aion2timers.wiki";

type Props = { params: Promise<{ locale: string }> };

type CatalogCopy = { heading: string; description: string; introduction: string; fallback: string };
const catalogCopy: Record<string, CatalogCopy> = {
  en: { heading: "All Pages", description: "Complete page directory of {site}: guides, categories and articles.", introduction: "Browse every guide and article on {site}.", fallback: "Available articles are in English; their links open the English pages." },
  es: { heading: "Todas las páginas", description: "Directorio completo de {site}: guías, categorías y artículos.", introduction: "Explora todas las guías y los artículos de {site}.", fallback: "Los artículos disponibles están en inglés; sus enlaces abren las páginas en inglés." },
  pt: { heading: "Todas as páginas", description: "Diretório completo de {site}: guias, categorias e artigos.", introduction: "Explore todos os guias e artigos de {site}.", fallback: "Os artigos disponíveis estão em inglês; os links abrem as páginas em inglês." },
  de: { heading: "Alle Seiten", description: "Vollständiges Seitenverzeichnis von {site}: Anleitungen, Kategorien und Artikel.", introduction: "Entdecke alle Anleitungen und Artikel auf {site}.", fallback: "Die verfügbaren Artikel sind auf Englisch; die Links öffnen die englischen Seiten." },
  fr: { heading: "Toutes les pages", description: "Répertoire complet de {site} : guides, catégories et articles.", introduction: "Parcourez tous les guides et articles de {site}.", fallback: "Les articles disponibles sont en anglais ; les liens ouvrent les pages en anglais." },
};
function getCatalogCopy(locale: string): CatalogCopy {
  const copy = catalogCopy[locale];
  if (!copy) throw new Error(`Missing catalog translation: ${locale}`);
  return copy;
}


export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const copy = getCatalogCopy(locale);
  return {
    title: `${copy.heading} — ${en.site.name}`,
    description: copy.description.replace("{site}", en.site.name),
    alternates: {
      canonical: `${siteUrl}${localizeHref("/catalog", locale)}`,
      languages: {
        ...Object.fromEntries(routing.locales.map((loc) => [loc, `${siteUrl}${localizeHref("/catalog", loc)}`])),
        "x-default": `${siteUrl}/catalog`,
      },
    },
  };
}

export default async function CatalogPage({ params }: Props) {
  const { locale } = await params;
  const copy = getCatalogCopy(locale);
  const translatedPaths = await getAllContentPaths(locale as Locale);
  const contentLocale: Locale = translatedPaths.length ? locale as Locale : routing.defaultLocale;
  const paths = translatedPaths.length ? translatedPaths : await getAllContentPaths(contentLocale);
  const content = (await Promise.all(paths.map((item) => getContent(item.contentType, item.slug, contentLocale))))
    .filter((item): item is ContentData => item !== null && item.locale === contentLocale);
  const nav = await getTranslations({ locale, namespace: "nav" });
  const groups = NAVIGATION_CONFIG.flatMap((section) => {
    const slug = section.path.slice(1);
    const items = content.filter((item) => item.contentType === slug)
      .sort((a, b) => a.metadata.title.localeCompare(b.metadata.title));
    if (!items.length) return [];
    return [{
      slug,
      title: nav(section.key),
      count: items.length,
      links: items.map((item) => ({ label: item.metadata.title, href: `/${slug}/${item.slug}` })),
    }];
  });
  if (!groups.length) throw new Error(`Catalog content unavailable for locale: ${locale}`);
  return (
    <main className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <h1 className="text-3xl font-extrabold tracking-tight text-foreground">{copy.heading}</h1>
      <p className="mt-3 text-muted-foreground">{copy.introduction.replace("{site}", en.site.name)}</p>
      {contentLocale !== locale && <p className="mt-3 text-sm text-muted-foreground">{copy.fallback}</p>}
      <div className="mt-8 space-y-8">
        {groups.map((group) => (
          <section key={group.slug}>
            <h2 className="text-xl font-bold text-foreground">
              <Link href={localizeHref(`/${group.slug}`, contentLocale)} className="hover:text-[hsl(var(--nav-theme))]">{group.title}</Link>
              <span className="ml-2 text-sm font-normal text-muted-foreground">({group.count})</span>
            </h2>
            <ul className="mt-3 grid gap-1.5 sm:grid-cols-2">
              {group.links.filter((link) => link.href !== `/${group.slug}`).map((link) => (
                <li key={link.href}>
                  <Link href={localizeHref(link.href, contentLocale)} className="text-sm text-muted-foreground hover:text-[hsl(var(--nav-theme))]">{link.label}</Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </main>
  );
}
