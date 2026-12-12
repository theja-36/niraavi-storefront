import Link from "next/link";
import { pages } from "@/lib/content";
import { asset } from "@/lib/asset";
import { pageMetadata } from "@/lib/seo";
import { PageSections } from "@/components/PageSections";

const a = pages.about;
export const metadata = pageMetadata({ title: a.title, description: a.intro.slice(0, 160), path: "/about", image: a.image.src });

export default function AboutPage() {
  return (
    <>
      <header className="container-x pt-12 pb-12 md:pt-20 md:pb-16">
        <h1 className="text-5xl leading-none md:text-8xl">{a.title}</h1>
        <p className="text-fg/85 mt-8 max-w-3xl text-xl leading-relaxed md:text-2xl">{a.intro}</p>
      </header>
      <div className="bg-surface aspect-[16/9] w-full overflow-hidden md:aspect-[21/9]">
        <img src={asset(a.image.src)} alt={a.image.alt} width={1600} height={900} fetchPriority="high" className="h-full w-full object-cover" />
      </div>
      <div className="container-x py-20 md:py-28">
        <PageSections sections={a.sections} />
        {a.cta && (
          <Link href={a.cta.href} className="btn btn-primary mt-14">
            {a.cta.label}
          </Link>
        )}
      </div>
    </>
  );
}
