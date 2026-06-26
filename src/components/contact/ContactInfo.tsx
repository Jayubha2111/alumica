import { MapPin, Phone, Globe, Mail } from "lucide-react";
import { company } from "../../data/company";

export function ContactInfo() {
  return (
    <div className="space-y-6">
      <div className="card space-y-5 p-7 sm:p-8">
        <div className="flex items-start gap-3">
          <MapPin size={20} className="mt-0.5 shrink-0 text-accent-500 dark:text-accent-300" />
          <div>
            <p className="text-sm font-semibold text-primary-900 dark:text-secondary-100">Visit Us</p>
            <p className="mt-1 text-sm text-primary-700/70 dark:text-secondary-300/60">
              {company.address.line1}
              <br />
              {company.address.line2}
              <br />
              {company.address.line3}
            </p>
          </div>
        </div>
        <div className="flex items-start gap-3">
          <Phone size={20} className="mt-0.5 shrink-0 text-accent-500 dark:text-accent-300" />
          <div>
            <p className="text-sm font-semibold text-primary-900 dark:text-secondary-100">Call Us</p>
            <a href={`tel:${company.phoneRaw}`} className="mt-1 block text-sm text-primary-700/70 dark:text-secondary-300/60">
              {company.phone}
            </a>
          </div>
        </div>
        <div className="flex items-start gap-3">
          <Mail size={20} className="mt-0.5 shrink-0 text-accent-500 dark:text-accent-300" />
          <div>
            <p className="text-sm font-semibold text-primary-900 dark:text-secondary-100">Email Us</p>
            <a href={`mailto:${company.email}`} className="mt-1 block text-sm text-primary-700/70 dark:text-secondary-300/60">
              {company.email}
            </a>
          </div>
        </div>
        <div className="flex items-start gap-3">
          <Globe size={20} className="mt-0.5 shrink-0 text-accent-500 dark:text-accent-300" />
          <div>
            <p className="text-sm font-semibold text-primary-900 dark:text-secondary-100">Website</p>
            <a
              href={`https://${company.website}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 block text-sm text-primary-700/70 dark:text-secondary-300/60"
            >
              {company.website}
            </a>
          </div>
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl shadow-card">
        <iframe
          src={company.mapEmbedUrl}
          width="100%"
          height="280"
          style={{ border: 0 }}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Alumica PVC World location map"
        />
      </div>
    </div>
  );
}
