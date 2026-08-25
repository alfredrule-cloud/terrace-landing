// Placeholder content for the fictional Brookhaven Links golf club.
// Imagery sourced from Unsplash (golf course / clubhouse photography).

export const club = {
  name: "Brookhaven Links",
  founded: 1962,
  par: 72,
  holes: 18,
  yardage: 7218,
  address: "1 Brookhaven Way, Hillcrest Valley",
  phone: "(555) 018-7200",
  email: "reservations@brookhavenlinks.com",
  hours: [
    { label: "Mon – Thu", value: "6:00 AM – 7:00 PM" },
    { label: "Fri – Sun", value: "6:00 AM – 8:00 PM" },
    { label: "Pro Shop", value: "7:00 AM – 6:00 PM" },
  ],
};

export const stats = [
  { value: 18, suffix: "", label: "Holes" },
  { value: 1962, suffix: "", label: "Established", format: "plain" as const },
  { value: 72, suffix: "", label: "Par" },
  { value: 7218, suffix: " yds", label: "Championship Length" },
];

export const holes = [
  {
    number: 1,
    name: "The Opener",
    par: 4,
    yardage: 412,
    description:
      "A gentle dogleg right through century oaks — a fair test to settle the nerves before the round unfolds.",
    image:
      "https://images.unsplash.com/photo-1587174786622-969b3fd1c1e5?q=80&w=1600&auto=format&fit=crop",
  },
  {
    number: 4,
    name: "Brook's Bend",
    par: 3,
    yardage: 187,
    description:
      "A par 3 played over the namesake brook to a green guarded by three deep bunkers. Club selection is everything.",
    image:
      "https://images.unsplash.com/photo-1600783245777-4a67c8c8b62a?q=80&w=1600&auto=format&fit=crop",
  },
  {
    number: 9,
    name: "The Ridge",
    par: 5,
    yardage: 561,
    description:
      "A sweeping risk-reward par 5 along an elevated ridge, with panoramic views back toward the clubhouse.",
    image:
      "https://images.unsplash.com/photo-1592919505780-303950717480?q=80&w=1600&auto=format&fit=crop",
  },
  {
    number: 13,
    name: "Whispering Pines",
    par: 4,
    yardage: 438,
    description:
      "A narrow tree-lined corridor demanding precision off the tee, framed by a century of pines on either side.",
    image:
      "https://images.unsplash.com/photo-1600783245776-8d0cf4dc1c4a?q=80&w=1600&auto=format&fit=crop",
  },
  {
    number: 18,
    name: "The Homecoming",
    par: 4,
    yardage: 429,
    description:
      "A closing hole worthy of the round — water down the entire left side, green set right below the clubhouse terrace.",
    image:
      "https://images.unsplash.com/photo-1611374243147-9d1b2c4b8b9d?q=80&w=1600&auto=format&fit=crop",
  },
];

export const galleryImages = [
  {
    src: "https://images.unsplash.com/photo-1587174786622-969b3fd1c1e5?q=80&w=1400&auto=format&fit=crop",
    alt: "Fairway lined with mature oak trees at sunrise",
    tall: true,
  },
  {
    src: "https://images.unsplash.com/photo-1600783245777-4a67c8c8b62a?q=80&w=1400&auto=format&fit=crop",
    alt: "Par 3 green guarded by bunkers",
  },
  {
    src: "https://images.unsplash.com/photo-1592919505780-303950717480?q=80&w=1400&auto=format&fit=crop",
    alt: "Elevated ridge fairway with panoramic valley views",
  },
  {
    src: "https://images.unsplash.com/photo-1600783245776-8d0cf4dc1c4a?q=80&w=1400&auto=format&fit=crop",
    alt: "Tree-lined fairway through tall pines",
    tall: true,
  },
  {
    src: "https://images.unsplash.com/photo-1445205170230-053b83016050?q=80&w=1400&auto=format&fit=crop",
    alt: "Clubhouse terrace overlooking the 18th green",
  },
  {
    src: "https://images.unsplash.com/photo-1526676037777-05a232554f77?q=80&w=1400&auto=format&fit=crop",
    alt: "Golf clubs resting on a manicured green",
  },
  {
    src: "https://images.unsplash.com/photo-1592932073082-93b8f95bd8f8?q=80&w=1400&auto=format&fit=crop",
    alt: "Sunset over the back nine",
    tall: true,
  },
  {
    src: "https://images.unsplash.com/photo-1620049267528-2bee6bb9f31b?q=80&w=1400&auto=format&fit=crop",
    alt: "Putting green with flag in soft morning light",
  },
];

export const testimonials = [
  {
    quote:
      "Brookhaven doesn't just host a round of golf — it hosts an occasion. Every hole feels considered, every view earned.",
    name: "Margaret Ellsworth",
    role: "Member since 1998",
  },
  {
    quote:
      "The finish on eighteen, water down the left with the clubhouse rising behind the green, is one of the great closing holes anywhere.",
    name: "Daniel Osei",
    role: "Golf Digest Contributor",
  },
  {
    quote:
      "We hosted our client retreat here and it set a new bar. Immaculate conditioning, warm service, unforgettable scenery.",
    name: "Priya Chandrasekaran",
    role: "Corporate Events, Hearthstone Group",
  },
];

export const membershipTiers = [
  {
    name: "Fairway",
    price: "$285",
    period: "/mo",
    description: "Weekday access with full clubhouse privileges.",
    features: [
      "Unlimited weekday rounds",
      "Clubhouse & dining access",
      "10% pro shop discount",
      "2 guest passes / month",
    ],
    featured: false,
  },
  {
    name: "Championship",
    price: "$495",
    period: "/mo",
    description: "Unrestricted access for the year-round golfer.",
    features: [
      "Unlimited access, 7 days a week",
      "Priority tee time booking",
      "20% pro shop discount",
      "6 guest passes / month",
      "Complimentary cart & range",
    ],
    featured: true,
  },
  {
    name: "Legacy",
    price: "$895",
    period: "/mo",
    description: "The full Brookhaven experience, for members and family.",
    features: [
      "Everything in Championship",
      "Family membership included",
      "Private locker & storage",
      "Annual member tournament invite",
      "Reciprocal club access",
    ],
    featured: false,
  },
];

export const experiences = [
  {
    title: "Private Lessons",
    description: "One-on-one coaching with our PGA teaching staff.",
    image:
      "https://images.unsplash.com/photo-1592919505780-303950717480?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "Corporate Retreats",
    description: "Full-course buyouts with catering and event staff.",
    image:
      "https://images.unsplash.com/photo-1445205170230-053b83016050?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "Member Tournaments",
    description: "A full calendar of seasonal cups and invitationals.",
    image:
      "https://images.unsplash.com/photo-1600783245777-4a67c8c8b62a?q=80&w=1200&auto=format&fit=crop",
  },
];

export const navLinks = [
  { href: "/the-course", label: "The Course" },
  { href: "/membership", label: "Membership" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
];
