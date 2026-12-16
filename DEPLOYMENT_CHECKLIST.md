# Pre-Launch Asset & Configuration Checklist

This static website for **Jnana Bharathi School (Jnana Bharathi Institutions)** is complete and production-ready in code. Before final public launch, update the centralized configuration and asset folders with the official school-verified details listed below.

## 1. Official Contact & Domain Configuration (`src/config/site.ts`)
- **`contact.phoneDisplay` & `contact.phoneHref`**: Add the official school telephone number (activates header bar, footer, contact cards, and floating call button).
- **`contact.whatsappNumber`**: Add the official WhatsApp number in international digit format (e.g. `91XXXXXXXXXX`) to enable direct WhatsApp submission in the Admission Enquiry Form and the floating WhatsApp action.
- **`contact.email`**: Add the official school email address.
- **`domain.confirmedOrigin`**: Set the confirmed canonical production URL (e.g. `https://...`) to activate canonical `<link>` tags and `sitemap.xml` URLs.
- **`socialChannels`**: Add verified Facebook, Instagram, and YouTube URLs if maintained by the school.
- **`admissionsYearConfirmed`**: Update only when the school confirms opening admissions for a specific academic year.

## 2. Google Maps Pin Verification (`src/config/site.ts`)
- Confirm the exact Google Maps campus coordinates/embed URL for Dodagatta Road, Kalyandurg, Anantapur District, Andhra Pradesh – 515761.
- Set `address.mapsMarkerVerified: true` and `address.mapsEmbedUrl` to enable the embedded interactive map alongside the Get Directions button.

## 3. Official School Photography (`public/images/`)
All current WebP images in `public/images/campus/`, `public/images/academics/`, `public/images/facilities/`, and `public/images/gallery/` are clearly labelled representative illustrations awaiting authentic school photographs. Replace with compressed `.webp` photographs of:
- School building exterior, entrance, and campus
- Students in classrooms and digital classroom interactive panels
- Computer laboratory, robotics, AI, and coding sessions
- Library, hostel, and school transportation
- NCC (boys and girls), sports, drawing/creative arts, educational tours, and school events

## 4. Management Portraits (`public/images/management/` & `src/data/management.ts`)
- All four official leadership portraits (**M. Ramesh Babu**, **M. Sasikala**, **B. Srisaila**, and **Shaheedha**) are uploaded and integrated in `public/images/management/`.

## 5. Official Branding & Statement Approval
- **Official School Logo**: Official crest uploaded and integrated at `public/images/brand/school-logo.webp` and `src/app/icon.png`.
- **Vision & Mission**: Obtain formal approval from school management for the proposed Vision and Mission statements in `src/config/site.ts`.
