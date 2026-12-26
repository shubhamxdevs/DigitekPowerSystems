# Digitek Power Systems V3 Blue

Frontend-only business website. React 19, Vite 7, Tailwind CSS 4, React Router, Lucide, GSAP and Lenis. The build generates static files, six product PDFs and a combined catalogue. There is no database or application server. EmailJS handles form delivery when configured.

## Start

Use Node 22.12 or newer. Open a terminal in the folder containing package.json.

```sh
npm ci
npm run dev
```

Open the URL printed by Vite. To test the production version:

```sh
npm run build
npm run preview
```

The separate Digitek-V3-Grid-Preview.html file is a snapshot for offline review. Open it in a browser. Edit this project for real changes. The preview uses hash links and embeds the PDFs. It does not pick up future edits to this project.

## One place for enquiries

All quotes, service requests and callbacks go to **/enquiry**. That page contains the only form, in src/components/Contact.jsx. Product pages and comparisons pass a model. Industry and service pages pass the site context or support topic. The finder totals quantity × input watts and forwards the equipment list. It does not calculate runtime or select a safe UPS size. Keep names, phone numbers and other personal data out of the equipment list because that summary travels in the URL.

### EmailJS and Gmail

1. Connect your business Gmail account inside EmailJS. Create an email template with a fixed recipient (the business inbox), the connected account as sender and {{reply_to}} as Reply-To. The displayed email in config.js does not control email routing.
2. Copy the **Service ID**, **Template ID** and **Public Key** to the emailjs object in the root config.js. All browser code is public. Never put Gmail passwords, app passwords, private keys or tokens there.
3. Suggested subject: Digitek | {{enquiry_type}} | {{product}}
4. Suggested template body:

```text
Name: {{from_name}}
Company: {{company}}
Email: {{reply_to}}
Phone: {{phone}}
Product: {{product}}

{{message}}
```

The original six template variables are preserved. The message includes extra fields where provided. Optional variables for custom layouts are {{enquiry_type}}, {{application}}, {{quantity}}, {{runtime}}, {{city}}, {{service}}, {{model}}, {{serial}} and {{call_time}}.

5. Configure allowed website origins in EmailJS if supported by your account. Test all three options from the deployed site. Check receipt in Gmail and test Reply. Without valid settings the form stays in preview mode. A failed submission retains the visitor's draft.
6. Add WhatsApp in config.js with country code and digits only. The contact page will then show a WhatsApp link with the selected product or service and context. The visitor must send the message in WhatsApp.

## Before sharing publicly

- Replace **XXXX** with approved details in config.js and src/products.js. Fill in phone, email, address, year, services, history, mission, facilities, certifications, numeric stats, project references, client logo paths and coverage. Never add made-up figures or publish other companies' logos without permission.
- Leave showDrafts true while reviewing. Set it to false before launch to hide unconfirmed service categories and unfinished statistics, company stories, client and project sections. This does not hide every missing contact or product field.
- Set confirmedServices to an array of approved IDs. Available IDs are installation, maintenance, batteries, inspection, repair and service-call. For example, use ['installation', 'batteries'] only if both services are confirmed.
- Locations accept city, address and numeric lat/lng. A confirmed coordinate pair enables an OpenStreetMap embed. No map request is made until coordinates are supplied. Check coverage and the map marker before launch.
- Four catalogue photos came from the supplied PDF. Two images were inconsistent with their descriptions. Confirm the 4.5 Ah battery brand and the transfer switch model. Save approved photos under public/images and replace each null image field with a path like '/images/ats.jpg'. For extra views, add a gallery array of image paths. The PDF generator expects the primary image to be a JPEG.
- Homepage, application and engineering images are illustrations, not records of actual installations. Replace them as needed and confirm the company description, specs, services and photo permissions.
- Verify PDF downloads and the form after any changes. The generated sheets summarize the supplied catalogue. They are not official manufacturer certificates.

## Where to edit

| File | Responsibility |
| --- | --- |
| config.js | Business data, contact channels, EmailJS |
| src/products.js | Product slugs, specifications, images, features, FAQs |
| src/content.js | Industry and service descriptions, routing helpers |
| src/components/Header.jsx | Mega menus and footer |
| src/components/Hero.jsx | Hero slides and navigation |
| src/components/Contact.jsx | Shared enquiry page |
| src/emailjs.js | Browser request to EmailJS |
| src/index.css | Tailwind theme, typography, responsive styling |
| scripts/pdfs.mjs | Product PDF generation with pdf-lib |
| scripts/pages.mjs | Static entry files for shareable routes |

Keep product slugs unique. If reordering products, review the industry mappings in src/content.js. The build generates PDFs at dev server start and before each production build. Restart the dev server after changing PDF content. Check layout if substantially extending the supplied text.

## Deploy

Deploy the project at the root of a domain. Use Vite as the framework preset, npm run build as the build command and dist as the output folder. The build includes direct entry points for each route and a fallback for Vercel. Publish the dist folder only if uploading a static build manually. Public files include bundled fonts, product sheets and third-party notices. No external font server is required.
