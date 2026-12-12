import { site } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { ContactForm } from "@/components/ContactForm";

const c = site.contact;
export const metadata = pageMetadata({ title: c.title, description: c.intro, path: "/contact" });

export default function ContactPage() {
  return (
    <div className="container-x pt-12 pb-24 md:pt-20">
      <div className="grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h1 className="text-5xl leading-none md:text-7xl">{c.title}</h1>
          <p className="text-fg/85 mt-6 max-w-md text-lg leading-relaxed">{c.intro}</p>
          <dl className="mt-10 space-y-6 text-[0.9375rem]">
            <div>
              <dt className="text-muted text-sm">Email</dt>
              <dd className="mt-1">
                <a href={`mailto:${c.email}`} className="link-underline">
                  {c.email}
                </a>
              </dd>
            </div>
            {c.phone && (
              <div>
                <dt className="text-muted text-sm">Phone</dt>
                <dd className="mt-1">
                  <a href={`tel:${c.phone.replace(/\s+/g, "")}`} className="link-underline">
                    {c.phone}
                  </a>
                </dd>
              </div>
            )}
            {c.address && (
              <div>
                <dt className="text-muted text-sm">Address</dt>
                <dd className="mt-1">
                  <address className="not-italic">
                    {c.address.map((l) => (
                      <span key={l} className="block">
                        {l}
                      </span>
                    ))}
                  </address>
                </dd>
              </div>
            )}
            {c.hours && (
              <div>
                <dt className="text-muted text-sm">Hours</dt>
                <dd className="mt-1">
                  {c.hours.map((l) => (
                    <span key={l} className="block">
                      {l}
                    </span>
                  ))}
                </dd>
              </div>
            )}
          </dl>
        </div>
        <div className="lg:col-span-6 lg:col-start-7">
          <ContactForm />
        </div>
      </div>
    </div>
  );
}
