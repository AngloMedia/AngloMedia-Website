// Central site details. Update these values and they change everywhere on the site.
export const site = {
  name: "AngloMedia",
  legalName: "AngloMedia Group",
  tagline: "Communications & public relations",
  description:
    "AngloMedia uses the power of English to help corporations, educational institutions, embassies and civic organisations reach Morocco's growing English-speaking markets.",
  email: "kbb@anglomedia.ma",
  phone: "+212 615 759 248",
  // Same number, digits only, for WhatsApp links.
  whatsapp: "212615759248",
  location: "Rabat, Morocco",
  // Barrett's Substack address, e.g. "https://name.substack.com". Leave empty
  // to hide the blog.
  substack: "https://kbarrettbilali.substack.com",
};

export const nav = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/training", label: "Training" },
  ...(site.substack ? [{ href: "/blog", label: "Blog" }] : []),
  { href: "/words", label: "Word Lists" },
  { href: "/contact", label: "Contact" },
];

export const services = [
  {
    title: "Public Relations",
    summary:
      "Strategic PR for institutions and businesses that builds visibility, credibility and trust with English-speaking audiences.",
    points: [
      "Media relations and press releases",
      "Reputation and stakeholder communication",
      "Launches, events and campaigns",
    ],
  },
  {
    title: "Direct Marketing",
    summary:
      "Reach English-speaking consumers in Morocco directly, backed by well-managed data and real audience insight.",
    points: [
      "Direct marketing to English-speaking consumers",
      "Database management for commercial clients",
      "Surveys and market research",
    ],
  },
  {
    title: "Copywriting & Content",
    summary:
      "Compelling English-language copy and content that speaks to your audience and reflects your brand.",
    points: [
      "Copywriting for commercial clients",
      "Website, social media and newsletter content",
      "Speeches and presentations",
    ],
  },
  {
    title: "Editing & Corporate Publications",
    summary:
      "Polished, professional English for every document your organisation publishes.",
    points: [
      "Brochures and annual reports",
      "Corporate communications",
      "Editing and proofreading",
    ],
  },
  {
    title: "Business Promotion",
    summary:
      "Introducing entrepreneurs, small businesses and new opportunities to the English-speaking community.",
    points: [
      "Promoting entrepreneurs and small businesses in Morocco",
      "Business profiles and introductions",
      "Showcasing business opportunities",
    ],
  },
  {
    title: "Government Contracts & Grants",
    summary:
      "Helping Moroccan companies and non-profits compete for U.S. government contracts and grant funding.",
    points: [
      "SAM.gov registration for procurement and grants",
      "Grant research and proposal writing",
      "Proposal editing and compliance review",
    ],
  },
  {
    title: "Publishing",
    summary:
      "Special-interest articles and in-depth stories for English-speaking readers across the MENA region.",
    points: [
      "Culture and business features",
      "Technology, politics and lifestyle stories",
      "In-depth news and analysis",
    ],
  },
];

export const clients = [
  "Corporations",
  "Educational Institutions",
  "Embassies",
  "Civic Organisations",
];
