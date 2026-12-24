import Image from "next/image";
import Link from "./SiteLink";
import { auditLink, checkupLink, qrLink, profileAuditLink, reviewLink, serviceIndex, serviceLinks } from "@/lib/site-links";

export default function Footer({ compact = false }: { compact?: boolean }) {
  return (
    <footer className={`border-t border-muted-border bg-midnight mt-auto ${compact ? "py-12 lg:pt-16 lg:pb-10" : "py-20 px-6 md:px-12"}`}>
      <div className={`max-w-[1400px] mx-auto grid md:grid-cols-2 xl:grid-cols-[1.2fr_1fr_.8fr_1fr] ${compact ? "gap-8 px-6 min-[700px]:px-8 lg:px-12" : "gap-12"}`}>
        <div className="max-w-sm">
          <div className="flex items-center gap-3 mb-4">
            <Image src="/images/logo.png" alt="True Path Digital Logo" title="True Path Digital — Lolo, Montana" width={32} height={32} className="w-8 h-auto object-contain logo-mark" />
            <p className="font-serif text-2xl font-medium tracking-tight">True Path Digital.</p>
          </div>
          <p className={`text-muted-text text-base leading-relaxed max-w-sm ${compact ? "mb-4" : "mb-8"}`}>
            I help service business owners spot where calls, website inquiries, and estimates fall through the cracks.
          </p>
          <p className="text-muted-text text-sm leading-relaxed max-w-sm">
            On-site consulting in Lolo, <Link href="/missoula" className="underline underline-offset-4 hover:text-primary">Missoula</Link>, Hamilton, and Polson. Remote consulting across Montana, including Kalispell. Travel outside the local area by arrangement.
          </p>
        </div>
        
        <nav aria-label="Services">
          <h2 className="text-primary text-sm font-medium uppercase tracking-widest mb-6">Services</h2>
          <ul className="space-y-4 text-muted-text text-sm">
            {[serviceIndex, auditLink, ...Object.values(serviceLinks)].map(({ href, name }) => (
              <li key={href}><Link href={href} className="hover:text-primary transition-colors">{name}</Link></li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Explore">
          <h2 className="text-primary text-sm font-medium uppercase tracking-widest mb-6">Explore</h2>
          <ul className="space-y-4 text-muted-text text-sm">
            <li><Link href="/#credibility" className="hover:text-primary transition-colors">About Trevor</Link></li>
            <li><Link href="/work" className="hover:text-primary transition-colors">Client case studies</Link></li>
            <li><Link href="/insights" className="hover:text-primary transition-colors">Articles</Link></li>
            <li><Link href={qrLink.href} className="hover:text-primary transition-colors">{qrLink.name}</Link></li>
            <li><Link href={reviewLink.href} className="hover:text-primary transition-colors">{reviewLink.name}</Link></li>
            <li><Link href={profileAuditLink.href} className="hover:text-primary transition-colors">{profileAuditLink.name}</Link></li>
            <li><Link href={checkupLink.href} className="hover:text-primary transition-colors">{checkupLink.name}</Link></li>
          </ul>
        </nav>

        <div>
          <h2 className="text-primary text-sm font-medium uppercase tracking-widest mb-6">Contact</h2>
          <ul className="space-y-4 text-muted-text [overflow-wrap:anywhere]">
            <li><a href="mailto:trevor@truepath406.com" className="hover:text-primary transition-colors">trevor@truepath406.com</a></li>
            <li><a href="tel:+14068806992" className="hover:text-primary transition-colors">(406) 880-6992</a></li>
            <li>Lolo, Montana · Service-area business</li>
            <li>Monday–Friday, 9:00 a.m.–5:00 p.m. Mountain Time{compact && ". Closed Saturday and Sunday."}</li>
            <li>Meetings at your business or online, by appointment.</li>
          </ul>
        </div>
      </div>
      
      <div className={`max-w-[1400px] mx-auto border-t border-muted-border text-sm text-muted-text flex flex-col sm:flex-row sm:justify-between gap-4 ${compact ? "px-6 min-[700px]:px-8 lg:px-12 mt-10 pt-6" : "mt-20 pt-8"}`}>
        <p>&copy; {new Date().getFullYear()} True Path Digital. All rights reserved.</p>
        <Link href="/privacy-policy" className="underline underline-offset-4 hover:text-primary transition-colors">Privacy Policy</Link>
      </div>
    </footer>
  );
}
