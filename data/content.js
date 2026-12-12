/* =====================================================================
   ALL WEBSITE TEXT LIVES IN THIS FILE.
   ---------------------------------------------------------------------
   - Replace every [PLACEHOLDER] with real, verified information.
   - Never add achievements, awards, projects or numbers that aren't true.
   - Images: put files in /public/images and write the path, e.g.
       image: "/images/hero.jpg"
     Leave an image as null to show an elegant placeholder frame.
   - To HIDE an item (a stat, award…), delete it from
     its list or leave its main field as an empty string "".

   SOURCE: text below is taken from https://mgcdevelopments.com
   (Home, About, Projects, Contact). Lines marked
   "CONFIRM" differ between pages of that website — check with MGC.
   ===================================================================== */

/* ---------- General site info (used in navbar, footer, contact) ---------- */
export const site = {
  name: "Ch. Nouman Iftikhar",
  title: "Chairman & CEO",
  company: "MGC Developments",
  companyUrl: "https://mgcdevelopments.com",
  companyLogo: "/images/mgc-logo.png", // shown in the footer (set to null to show the company name as text)
  description:
    "Ch. Nouman Iftikhar — Chairman & CEO of MGC Developments, builder of RDA-approved residential and commercial highrises across Bahria Town and DHA, Rawalpindi.",
  tagline: "Luxury, Stability & Prosperity For All.",
  email: "info@mgcdevelopments.com",
  phone: "+92 325 4441111",
  address: "MGC Head Office, Umair Plaza, Opp. DHA-II Gate 2, Main GT Road, Rawalpindi / Islamabad",
  bookingUrl: "", // e.g. a Calendly link. Leave "" to hide the "Book a call" button.
  // These are the MGC Developments company accounts. Replace with the CEO's personal accounts if he has them.
  social: [
    { label: "LinkedIn", url: "https://www.linkedin.com/company/mgcdevelopments/" },
    { label: "Instagram", url: "https://www.instagram.com/mgcdevelopments/" },
    { label: "Facebook", url: "https://www.facebook.com/mgcdevelopmentscom/" },
    { label: "YouTube", url: "https://www.youtube.com/@MGCDevelopments" },
  ],
};

/* ---------- Menu (navbar + footer) ----------
   Each href must match a section id on the homepage. */
export const navigation = [
  { label: "About", href: "#about" },
  { label: "Journey", href: "#journey" },
  { label: "Projects", href: "#projects" },
  { label: "Vision", href: "#vision" },
];

/* ---------- 1. Hero ---------- */
export const hero = {
  label: "Chairman & CEO — MGC Developments",
  thesis: "Building Legacies, Not Just Buildings.",
  image: "/images/hero.jpg", // wide, cinematic photo of MGC Jewel (2880 × 1800)
};

/* ---------- 2. CEO Introduction ---------- */
export const introduction = {
  statement:
    "Founder, Chairman & CEO of MGC Developments — carrying a family legacy of trust into Pakistan's skyline.",
  paragraphs: [
    "In 1990, Ch. Iftikhar founded MGC (Mian Group of Chakwal) and Mian Electronics. Inspired by this legacy of trust, his son Ch. Nouman Iftikhar expanded the group's mission into real estate with the founding of MGC Developments.",
    "Today MGC Developments builds RDA-approved residential and commercial highrises across Bahria Town and DHA, Rawalpindi — including MGC Jewel, Rawalpindi's first RDA-approved 300-foot highrise.",
  ],
  roles: ["Founder", "Chairman", "CEO"],
  portrait: "/images/portrait.jpg", // tall 4:5 portrait (1600 × 2000)
  signature: "/images/signature.png", // deep gold (#7D6233) on transparent background
};

/* ---------- 2b. Business Ventures (shown between Chapter I and Chapter II) ----------
   Two companies, shown side by side with equal weight.
   logo: path to a logo image, or null to show the name as a wordmark instead.
   image: path to a photo, or null to show a branded placeholder panel.
   Mian Electronics text, logo and photo are taken from mianelectronics.com.pk (About page) — replace
   with original high-resolution files when available. */
export const ventures = {
  heading: "Two enterprises. One legacy of trust.",
  items: [
    {
      name: "MGC Developments",
      sector: "Real Estate",
      logo: "/images/mgc-logo.png",
      logoSize: [488, 258],
      image: "/images/hero.jpg",
      imageAlt: "MGC Jewel, Phase 8, Bahria Town (project rendering)",
      text: "RDA-approved residential and commercial highrises across Bahria Town and DHA, Rawalpindi — including MGC Jewel, Rawalpindi's first RDA-approved 300-foot highrise.",
      meta: "Bahria Town & DHA, Rawalpindi",
      url: "https://mgcdevelopments.com",
    },
    {
      name: "Mian Electronics",
      sector: "Electronics & Home Appliances",
      logo: "/images/mian-electronics-logo.png", // white version (from mianelectronics.com.pk footer)
      logoSize: [552, 122],
      image: "/images/mian-electronics.jpg", // storefront visual from mianelectronics.com.pk/about (1254 × 1254)
      imageAlt: "Mian Electronics storefront at sunset",
      text: "One store in Chakwal grew into a company-owned retail network serving 66 cities across Pakistan — making genuine electronics easier to own through fair pricing, monthly installments and dependable after-sales care.",
      meta: "Chakwal · 66 cities across Pakistan",
      url: "https://www.mianelectronics.com.pk",
    },
  ],
};

/* ---------- 3. Leadership Philosophy ----------
   Quote is the CEO's message from mgcdevelopments.com/about.
   Principle titles were written from facts on the website — ask the CEO to approve the wording. */
export const philosophy = {
  quote:
    "We built MGC Developments with one mandate — that every Pakistani, regardless of income, deserves a home they are proud of and an investment that rewards them. Luxury should not be a privilege. It should be a right.",
  principles: [
    { title: "Luxury for all", text: "Every Pakistani, regardless of income, deserves a home they are proud of." },
    { title: "Government certified", text: "RDA-approved residential and commercial highrises." },
    { title: "Accessible ownership", text: "A 1% monthly payment plan with 0% interest and a 20% down payment." },
    { title: "A legacy of trust", text: "Built on the foundation of the Mian Group of Chakwal, founded in 1990." },
  ],
};

/* ---------- 4. Career Journey (oldest first) ----------
   CONFIRM: the website says "Pioneering Since 2023" for MGC Developments. */
export const journey = {
  heading: "A legacy built on trust.",
  milestones: [
    { year: "1990", title: "Mian Group of Chakwal", text: "Ch. Iftikhar founds MGC (Mian Group of Chakwal) and Mian Electronics." },
    { year: "2022", title: "Highest Taxpayer Award", text: "National Recognition 2022, presented by Dr. Arif Alvi, President of Pakistan." },
    { year: "2023", title: "MGC Developments", text: "The group enters real estate, and receives the Highest Accreditation Award at Pakistan Property Expo 2023." },
    { year: "2024", title: "Picasso by MGC", text: "Launch of Picasso by MGC, a food court and commercial building in Bahria Town Phase 7." },
    { year: "2026", title: "MGC Jewel", text: "Launch of MGC Jewel — a G+27 highrise in Bahria Town Phase 8 and Rawalpindi's first RDA-approved 300-foot highrise." },
  ],
};

/* ---------- 5. Achievements ("The Ledger") ----------
   Use real numbers only. Write the value exactly as it should appear,
   e.g. "24", "1.2M", "$3B", "15+". Numbers animate (count up) automatically.
   Set value to "" to hide a stat. */
export const achievements = {
  heading: "A record measured in trust and delivery.",
  stats: [
    { value: "8", label: "Projects" },
    { value: "2", label: "Presidential Awards" },
    { value: "30+", label: "Years of Group Legacy", featured: true }, // featured = shown large // CONFIRM: website says both "30+" and "33+"
    { value: "300+", label: "Professional Realtors" },
  ],
  awards: [
    { name: "Highest Accreditation Award", issuer: "Pakistan Property Expo — presented by the President of Pakistan", year: "2023" },
    { name: "Highest Taxpayer Award", issuer: "National Recognition — presented by the President of Pakistan", year: "2022" },
  ],
};

/* ---------- 6. Real Estate Projects ----------
   The FIRST project is shown large as the featured project.
   "type" creates the filter tabs automatically (e.g. Residential, Commercial).
   "year" is left empty where the website gives no year — add it if known.
   delivered: true → shows the DELIVERED seal on the project image. Only set it for projects that have
   actually been handed over (MGC-5: "delivered and RDA approved" per mgcdevelopments.com/projects).
   MGC Divine is tagged "Completed" there, but its own page says possession is still 5–6 months away. */
export const projects = {
  heading: "Redefining Rawalpindi's skyline.",
  items: [
    { name: "MGC Jewel", location: "Phase 8, Bahria Town", type: "Mixed-use", status: "Flagship", year: "", image: "/images/mgc-jewel.jpg", url: "https://mgcdevelopments.com/mgc-jewel/" },
    { name: "MGC Divine", location: "Phase 8, Bahria Town", type: "Hospitality", status: "Completed", year: "", image: "/images/mgc-divine.jpg", url: "https://mgcdevelopments.com/mgc-divine/" }, // CONFIRM status: website also says "grey structure complete"
    { name: "Holiday Inn Suites", location: "GT Road, Islamabad", type: "Hospitality", status: "IHG Partner", year: "", image: "/images/holiday-inn.jpg", url: "https://mgcdevelopments.com/holiday-inn-suites-islamabad/" },
    { name: "Liberty Terraces", location: "Phase 8, Bahria Town", type: "Residential", status: "Pre-Launch", year: "", image: "/images/liberty-terraces.jpg", url: "https://mgcdevelopments.com/liberty-terraces/" },
    { name: "MGC-5", location: "Phase 7, Bahria Town", type: "[TYPE]", status: "Delivered", delivered: true, year: "", image: "/images/mgc-5.jpg", url: "https://mgcdevelopments.com/mgc-5/" }, // CONFIRM type: not stated on the website
    { name: "Picasso by MGC", location: "Phase 7, Bahria Town", type: "Commercial", status: "Near Delivery", year: "", image: "/images/picasso.jpg", url: "https://mgcdevelopments.com/picasso-by-mgc/" },
    { name: "Best Western PLUS", location: "Phase 8, Bahria Town", type: "Hospitality", status: "4-Star Hotel", year: "", image: "/images/best-western.jpg", url: "https://mgcdevelopments.com/best-western/" },
    { name: "El Casa", location: "Mumtaz City, Islamabad", type: "Residential", status: "Pre-Launch", year: "", image: "/images/el-casa.jpg", url: "https://mgcdevelopments.com/elcasa-by-mgc/" },
  ],
};

/* ---------- 7. Business Vision ---------- */
export const vision = {
  statement: "Redefining Pakistan's Skyline.",
  text: "Luxury, stability and prosperity for all — homes Pakistanis are proud of, and investments that reward them.",
  image: null, // e.g. "/images/vision.jpg" (skyline or future project render)
  focus: [
    { title: "Highrise living", text: "MGC Jewel: G+27 floors, 32+ amenities and digital parking for 700 vehicles." },
    { title: "Hospitality", text: "Partnerships with IHG (Holiday Inn Suites) and Best Western PLUS." },
    { title: "Accessible investment", text: "A 1% monthly payment plan with 0% interest." },
  ],
};

/* ---------- 9. Contact & Investor Inquiry ---------- */
export const contact = {
  heading: "Begin a conversation.",
  intro:
    "For investment, partnership and media inquiries, contact the MGC Developments head office. Mon – Sat · 10:30am – 6:00pm PKT.",
  // Investment ranges for the investor form, e.g. ["PKR 1–5 Crore", "PKR 5–10 Crore"]. Leave [] to hide the field.
  investmentRanges: [],
  // Optional promise shown after sending, e.g. "1" → "The office will respond within 1 business day(s)". Leave "" to hide.
  responseTime: "",
};
