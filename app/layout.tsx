import type { Metadata } from "next";
import "@fontsource-variable/bricolage-grotesque";
import "@fontsource-variable/source-sans-3";
import Providers from "@/components/Providers";
import { portfolio as p } from "@/lib/data";
import "./globals.css";


export const metadata: Metadata = {
  metadataBase: new URL(p.site.url),
  title: { default: p.site.title, template: `%s | ${p.personal.name}` },
  description: p.site.description,
  keywords: p.site.keywords,
  authors: [{ name: p.personal.name, url: p.site.url }],
  creator: p.personal.name,
  alternates: { canonical: "/" },
  openGraph: { type: "website", url: p.site.url, title: p.site.title, description: p.site.description, siteName: `${p.personal.name} Portfolio` },
  twitter: { card: "summary_large_image", title: p.site.title, description: p.site.description },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: p.personal.name,
  jobTitle: p.personal.role,
  url: p.site.url,
  email: p.personal.email,
  address: { "@type": "PostalAddress", addressLocality: p.personal.location },
  sameAs: [p.personal.github, p.personal.linkedin],
  knowsAbout: p.skills.flatMap((g) => g.items.map((i) => i.name)),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
