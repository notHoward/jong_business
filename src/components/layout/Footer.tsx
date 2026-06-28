import { Link } from "@tanstack/react-router";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";
import { telHref, mailHref } from "@/utils/phone";

export function Footer() {
  return (
    <footer className="mt-16 border-t border-border bg-surface-muted">
      <div className="container-page grid gap-10 py-12 md:grid-cols-4">
        <div className="md:col-span-2">
          <h3 className="font-display text-lg font-bold text-foreground">
            {siteConfig.businessName}
          </h3>
          <p className="mt-2 max-w-sm text-sm text-muted-foreground">
            {siteConfig.description}
          </p>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-foreground">Pages</h4>
          <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
            <li><Link to="/" className="hover:text-primary">Home</Link></li>
            <li><Link to="/services" className="hover:text-primary">Services</Link></li>
            <li><Link to="/gallery" className="hover:text-primary">Gallery</Link></li>
            <li><Link to="/about" className="hover:text-primary">About</Link></li>
            <li><Link to="/contact" className="hover:text-primary">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-foreground">Contact</h4>
          <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
            <li className="flex items-center gap-2">
              <Phone className="h-4 w-4" />
              <a href={telHref} className="hover:text-primary">{siteConfig.phoneDisplay}</a>
            </li>
            <li className="flex items-center gap-2">
              <Mail className="h-4 w-4" />
              <a href={mailHref} className="hover:text-primary">{siteConfig.email}</a>
            </li>
            <li className="flex items-center gap-2"><MapPin className="h-4 w-4" /> Bulacan & NCR</li>
            <li className="flex items-center gap-2"><Clock className="h-4 w-4" /> {siteConfig.hours}</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border">
        <div className="container-page flex flex-col items-center justify-between gap-2 py-5 text-xs text-muted-foreground md:flex-row">
          <p>© {new Date().getFullYear()} {siteConfig.businessName}. All rights reserved.</p>
          <p>Serving Bulacan & NCR.</p>
        </div>
      </div>
    </footer>
  );
}
