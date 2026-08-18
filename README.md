# Website Development Specification (README)

**Target AI / Developer:** Antigravity Opus 4.6  
**Project:** Responsive Web Application for Dental Clinic  
**Client:** Excellence Oral Care & Implant Centre  

---

## 1. Project Overview & Objective

The primary objective of this website is to build a high-converting, professional, and mobile-first responsive web application for **Excellence Oral Care & Implant Centre**. 

### **Primary Goal**
- **Drive direct conversions via WhatsApp**: Every call-to-action (CTA), appointment booking button, and emergency contact link must directly route users to WhatsApp with pre-filled context messages.

---

## 2. Business & Practice Information

* **Clinic Name:** Excellence Oral Care & Implant Centre
* **Lead Practitioner:** Dr. Zeeshan Khan
* **Address:** Nawabganj Road, Near Tower Chowk, Hazaribagh, Jharkhand 825301
* **Primary CTA Destination:** WhatsApp (`https://wa.me/<PHONE_NUMBER>?text=...`)

---

## 3. Technology Stack & Constraints

To ensure maximum performance, zero external framework overhead, and lightning-fast loading speeds, the following strict technical constraints apply:

* **HTML5:** Semantic HTML (`<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`, `<article>`).
* **CSS3:** Native CSS with CSS Custom Properties (Variables), Flexbox, CSS Grid, and Media Queries.
* **JavaScript:** Vanilla JavaScript (ES6+) for interactive components (mobile drawer menu, modal popups, before/after slider, accordion FAQ).
* **FORBIDDEN:** Do NOT use external frameworks or utility libraries (No React, Vue, Tailwind CSS, Bootstrap, jQuery, etc.).

---

## 4. Brand Color Palette (Extracted from Logo)

The color scheme is directly extracted from the clinic's brand signboard logo:

| Element | Color Name | Hex Code | Usage |
| :--- | :--- | :--- | :--- |
| **Primary Brand Color** | Royal Blue | `#0B4F9C` | Brand logo, primary headers, key accents, navigation active states |
| **Secondary Accent** | Crimson Red | `#BD2026` | Secondary text ("ORAL CARE & IMPLANT CENTRE"), urgent badges, highlights |
| **Conversion CTA Color** | WhatsApp Green | `#25D366` | Primary conversion buttons, floating WhatsApp button |
| **Background Neutral** | Clean White / Off-White | `#FFFFFF` / `#F8FAFC` | Main section backgrounds, card containers |
| **Text Dark** | Deep Slate | `#1E293B` | Body copy, section titles |
| **Text Muted** | Neutral Grey | `#64748B` | Subtitles, footer copyright, secondary information |

---

## 5. Required Assets & Media Integration

1. **`logo.png`**:
   * **Usage**: The primary brand logo located in the assets root/folder.
   * **Placement**: Must be rendered in the main navigation sticky header (top-left) and in the footer section. Also use as or generate the browser favicon from this asset.

2. **`doctor.png`**:
   * **Usage**: Profile photo of Dr. Zeeshan Khan.
   * **Placement**: Integrated into the **Doctor Profile Section** alongside a dedicated badge/text confirming: *"Lead Dental Surgeon at Excellence Oral Care & Implant Centre"*.

---

## 6. Site Architecture & Layout Structure

### **Key Pages / Single-Page Sections:**
1. **Sticky Header & Mobile Navigation:**
   * Uses `logo.png` prominently on the top-left.
   * Quick navigation links (Home, About, Services, Results, Testimonials, FAQ, Contact).
   * Direct "Book on WhatsApp" CTA button.

2. **Hero Section:**
   * High-impact headline: *Advanced Oral Care & Precision Dental Implants*.
   * Subheadline highlighting Dr. Zeeshan Khan’s expertise.
   * Prominent **WhatsApp Appointment CTA** with pre-filled message: `"Hello Dr. Zeeshan Khan, I would like to book a dental consultation."`
   * Key callouts: Modern Equipment, Painless Procedures, Hygiene Guaranteed.

3. **Doctor Profile Section (Featured Practitioner):**
   * Displays `doctor.png` in an aesthetically framed portrait card.
   * Introduction to **Dr. Zeeshan Khan** highlighting his presence as the lead operating dentist at the clinic.
   * Qualifications, specializations (Implants, Root Canal, Cosmetic Dentistry), and patient care philosophy.

4. **Key Services Offered:**
   * Dental Implants & Restorations
   * Root Canal Treatment (RCT)
   * Smile Designing & Cosmetic Dentistry
   * Teeth Whitening & Cleaning
   * Orthodontic Aligners & Braces
   * Pediatric & General Dentistry

5. **Interactive Before & After Gallery (Patient Results):**
   * Visual transformation cards with Before & After image comparison tools (or side-by-side interactive image sliders using HTML/CSS/JS).
   * Categories: Smile Design, Dental Implants, Teeth Whitening.

6. **Patient Testimonials & Reviews:**
   * Real patient stories and rating stars (5-star ratings).
   * Google Review highlight badge with link/button to write a review.

7. **Frequently Asked Questions (FAQ Accordion):**
   * Common queries regarding implant cost, treatment painlessness, clinic timings, and WhatsApp booking process.

8. **Location & Contact Section:**
   * Embedded Google Map targeting: *Nawabganj Road Near Tower Chowk, Hazaribagh, Jharkhand 825301*.
   * Clinic Hours & Emergency WhatsApp contact banner.

9. **Footer:**
   * Incorporates `logo.png`, quick links, address details, legal disclaimer, and floating WhatsApp icon on screen bottom-right.

---

## 7. Recommended Additions Included for Maximum Conversions

1. **Sticky Floating WhatsApp Widget:**
   * Fixed at the bottom-right corner across all screen sizes with a subtle pulse animation.
   * Displays prompt: `"Chat with Dr. Zeeshan's Team"`.

2. **Pre-Filled WhatsApp Query Routing:**
   * Service-specific CTAs: Clicking "Book Dental Implant" routes to WhatsApp with text: `"Hi, I am interested in Dental Implants at Excellence Oral Care."`

3. **SEO & Local Schema Integration:**
   * Native Meta Tags (Title, Description, OpenGraph for social sharing).
   * `schema.org` JSON-LD Structured Data for `Dentist` / `LocalBusiness` for Google Search & Maps rankings.

4. **Performance Optimization:**
   * Mobile-first responsive breakpoints (`320px`, `768px`, `1024px`, `1280px`).
   * WebP/PNG image support with native lazy loading (`loading="lazy"`).

---

## 8. Deliverables Checklist for Opus 4.6

- [ ] `index.html` — Clean semantic HTML structure using `logo.png` and `doctor.png`.
- [ ] `styles.css` — Modern vanilla CSS using variables, flexbox, and grid.
- [ ] `script.js` — Vanilla JS for navigation toggle, before/after image slider, and dynamic WhatsApp URL generation.
- [ ] Asset Folder Integration — Verification that `logo.png` and `doctor.png` load properly across desktop and mobile screens.