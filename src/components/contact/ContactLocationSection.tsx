import React from "react";
import {
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { AdmissionEnquiryForm } from "@/components/forms/AdmissionEnquiryForm";

export function ContactLocationSection() {
  const { contact, address } = siteConfig;

  return (
    <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
      {/* Left Column: Address, Map & Contact Channels */}
      <div className="space-y-6 lg:col-span-5">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-8">
          <p className="text-xs font-semibold tracking-[0.18em] text-royal-600 uppercase">
            Institutional Campus
          </p>
          <h3 className="mt-1.5 font-serif text-2xl font-bold text-navy-900">
            {siteConfig.institutionName}
          </h3>

          <div className="mt-5 space-y-4 text-sm text-charcoal-900">
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-ice-50 text-royal-600">
                <MapPin className="h-5 w-5" aria-hidden="true" />
              </div>
              <address className="not-italic leading-relaxed">
                <strong className="font-semibold text-navy-900">
                  {address.title}
                </strong>
                <br />
                {address.street}, {address.town},
                <br />
                {address.district},
                <br />
                {address.state} – {address.postalCode}, {address.country}.
              </address>
            </div>

            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-ice-50 text-royal-600">
                <Clock className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <p className="font-semibold text-navy-900">School Office</p>
                <p className="text-slate-600">{contact.officeHours}</p>
              </div>
            </div>
          </div>

          {/* Click-to-Call, WhatsApp & Email Actions */}
          <div className="mt-6 space-y-3 border-t border-slate-200 pt-6">
            {contact.phoneDisplay && contact.phoneHref ? (
              <>
                <a
                  href={contact.phoneHref}
                  className="flex min-h-[46px] items-center justify-between gap-2 rounded-xl border border-slate-200 bg-ice-50 px-4 py-3 text-sm font-semibold text-navy-900 transition-colors hover:border-royal-600 hover:bg-white"
                >
                  <span className="inline-flex items-center gap-2.5">
                    <Phone className="h-4 w-4 shrink-0 text-royal-600" aria-hidden="true" />
                    <span>Call: {contact.phoneDisplay}</span>
                  </span>
                  <span className="shrink-0 text-xs text-royal-600">Tap to Call</span>
                </a>
                {contact.secondaryPhoneDisplay && contact.secondaryPhoneHref && (
                  <a
                    href={contact.secondaryPhoneHref}
                    className="flex min-h-[46px] items-center justify-between gap-2 rounded-xl border border-slate-200 bg-ice-50 px-4 py-3 text-sm font-semibold text-navy-900 transition-colors hover:border-royal-600 hover:bg-white"
                  >
                    <span className="inline-flex items-center gap-2.5">
                      <Phone className="h-4 w-4 shrink-0 text-royal-600" aria-hidden="true" />
                      <span>Call: {contact.secondaryPhoneDisplay}</span>
                    </span>
                    <span className="shrink-0 text-xs text-royal-600">Tap to Call</span>
                  </a>
                )}
              </>
            ) : (
              <div className="flex items-center gap-2.5 rounded-xl border border-dashed border-slate-300 bg-slate-50 px-4 py-3 text-xs text-slate-600">
                <Phone className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
                <span>
                  Click-to-Call will activate once the official school phone
                  number is provided.
                </span>
              </div>
            )}

            {contact.whatsappNumber ? (
              <>
                <a
                  href={`https://wa.me/${contact.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[46px] items-center justify-between gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-950 transition-colors hover:bg-emerald-100"
                >
                  <span className="inline-flex items-center gap-2.5">
                    <MessageCircle
                      className="h-4 w-4 shrink-0 text-emerald-700"
                      aria-hidden="true"
                    />
                    <span>WhatsApp: {contact.phoneDisplay ?? `+${contact.whatsappNumber}`}</span>
                  </span>
                  <ExternalLink className="h-4 w-4 shrink-0 text-emerald-700" aria-hidden="true" />
                </a>
                {contact.secondaryWhatsappNumber && (
                  <a
                    href={`https://wa.me/${contact.secondaryWhatsappNumber}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-[46px] items-center justify-between gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-950 transition-colors hover:bg-emerald-100"
                  >
                    <span className="inline-flex items-center gap-2.5">
                      <MessageCircle
                        className="h-4 w-4 shrink-0 text-emerald-700"
                        aria-hidden="true"
                      />
                      <span>
                        WhatsApp:{" "}
                        {contact.secondaryPhoneDisplay ??
                          `+${contact.secondaryWhatsappNumber}`}
                      </span>
                    </span>
                    <ExternalLink className="h-4 w-4 shrink-0 text-emerald-700" aria-hidden="true" />
                  </a>
                )}
              </>
            ) : (
              <div className="flex items-center gap-2.5 rounded-xl border border-dashed border-slate-300 bg-slate-50 px-4 py-3 text-xs text-slate-600">
                <MessageCircle
                  className="h-4 w-4 shrink-0 text-slate-400"
                  aria-hidden="true"
                />
                <span>
                  WhatsApp Enquiry button will activate once the official
                  WhatsApp number is provided.
                </span>
              </div>
            )}

            {contact.email ? (
              <a
                href={`mailto:${contact.email}`}
                className="flex min-h-[46px] items-center justify-between gap-2 rounded-xl border border-slate-200 bg-ice-50 px-4 py-3 text-sm font-semibold text-navy-900 transition-colors hover:border-royal-600 hover:bg-white"
              >
                <span className="inline-flex min-w-0 items-center gap-2.5">
                  <Mail className="h-4 w-4 shrink-0 text-royal-600" aria-hidden="true" />
                  <span className="break-all">{contact.email}</span>
                </span>
                <span className="shrink-0 text-xs text-royal-600">Email Us</span>
              </a>
            ) : (
              <div className="flex items-center gap-2.5 rounded-xl border border-dashed border-slate-300 bg-slate-50 px-4 py-3 text-xs text-slate-600">
                <Mail className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
                <span>
                  Email enquiry will activate once the official school email
                  address is provided.
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Google Maps Integration Card */}
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs">
          {address.mapsMarkerVerified && address.mapsEmbedUrl ? (
            <iframe
              title={`${siteConfig.institutionName} Location Map`}
              src={address.mapsEmbedUrl}
              className="h-64 w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          ) : (
            <div className="bg-architectural-grid p-6 sm:p-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-navy-900/15 bg-white px-3 py-1 text-[11px] font-semibold text-navy-900">
                <MapPin className="h-3.5 w-3.5 text-royal-600" aria-hidden="true" />
                <span>Dodagatta Road, Kalyandurg – 515761</span>
              </div>
              <h4 className="mt-3 font-serif text-lg font-bold text-navy-900">
                Campus Map & Directions
              </h4>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                Exact campus map pin verification is pending confirmation from
                school administration before embedding a fixed marker. Use the
                button below to search the campus address on Google Maps.
              </p>
            </div>
          )}

          <div className="border-t border-slate-200 bg-navy-900 px-6 py-4">
            <a
              href={address.mapsSearchUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-gold-500 px-4 py-2.5 text-sm font-semibold text-navy-950 transition-colors hover:bg-gold-400"
            >
              <Navigation className="h-4 w-4" aria-hidden="true" />
              <span>Get Directions on Google Maps</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      {/* Right Column: Admission Enquiry Form */}
      <div className="lg:col-span-7">
        <AdmissionEnquiryForm compact />
      </div>
    </div>
  );
}
