export const site = {
  name: "Shield Fire Compliance",
  shortName: "Shield",
  tagline: "Inspections you can verify.",
  promise: "Sprinkler and standpipe compliance for NYC buildings.",
  url: "https://www.shieldfirecompliance.com",
  email: "alex@shieldfirecompliance.com",
  phone: "(929) 412-1143",
  phoneHref: "tel:+19294121143",
  coverage: "All five NYC boroughs",
  // FDNY Certificate of Fitness numbers (S-12 sprinkler, S-13 standpipe).
  s12: "93607281",
  s13: "93635076",
  description:
    "Monthly fire sprinkler and standpipe inspections across all five NYC boroughs by an FDNY Certificate of Fitness holder, with a photo verified report the same day. Annual inspections, testing and repairs handled through Shield. From $110 per month.",
} as const;

export const nav = [
  { label: "Services", href: "/services" },
  { label: "How it works", href: "/how-it-works" },
  { label: "Pricing", href: "/pricing" },
  { label: "Managers & boards", href: "/for-managers-and-boards" },
  { label: "About", href: "/about" },
] as const;
