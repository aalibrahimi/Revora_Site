/**
 * English copy. `ar.ts` mirrors this shape; the `Dictionary` type is derived
 * from it so a missing Arabic string fails the build instead of the page.
 */
/** One pricing plan. */
export interface Tier {
  name: string;
  body: string;
  /** Empty until a figure is agreed; the page shows "Let's talk" instead. */
  price: string;
  featured?: boolean;
  features: string[];
  cta: string;
}

export const en = {
  meta: {
    title: "Revora · Booking operations for hotel sales teams",
    description:
      "Revora reads inquiry emails, checks the rooms, prepares the booking and the reply, and leaves the decision to your team.",
  },
  nav: {
    product: "Product",
    how: "How it works",
    pricing: "Pricing",
    signIn: "Sign in",
    menu: "Menu",
    close: "Close",
    lightMode: "Switch to light mode",
    darkMode: "Switch to dark mode",
    language: "العربية",
    languageLabel: "Read in Arabic",
    skip: "Skip to content",
  },
  footer: {
    tagline: "Booking operations for hotel sales teams.",
    product: "Product",
    company: "Company",
    links: {
      walkthrough: "Walkthrough",
      how: "How it works",
      security: "Security",
      pricing: "Pricing",
      signIn: "Sign in",
      changelog: "What's new",
    },
    rights: "Revora. All rights reserved.",
    madeIn: "Built in San Jose, California.",
  },
  home: {
    eyebrow: "For hotel sales teams",
    title: "Your inbox, handled before the morning meeting.",
    titleGilt: "handled",
    lead: "Revora reads every booking inquiry, checks the rooms, prepares the booking and the reply, and shows your team what to decide. Nothing is sent and nothing is confirmed without a person.",
    watch: "Watch it work",
    howLink: "See how it works",
    demoNote: "Recorded walkthrough of the product, 52 seconds. No sound.",
    pillarsEyebrow: "What Revora does",
    pillarsTitle: "Four things, in the right order.",
    pillars: [
      {
        k: "01",
        title: "Reads the email",
        body: "Date, time, guest count, room, catering and AV are pulled out of the message and shown next to the original, so nothing is retyped.",
      },
      {
        k: "02",
        title: "Checks the rooms",
        body: "Every request is checked against what is already on the calendar. A free room is marked free; a clash is marked a conflict, with the booking it collides with.",
      },
      {
        k: "03",
        title: "Prepares the work",
        body: "The booking is placed on the calendar as prepared, the acknowledgment goes out within the minute, and the reply is drafted with the right room and the right numbers.",
      },
      {
        k: "04",
        title: "Leaves the decision to you",
        body: "An associate confirms, declines or offers another room. A director approves what needs approval. Revora never books a room on its own.",
      },
    ],
    floorEyebrow: "Built for the sales floor",
    floorTitle: "A calm tool for an all-day job.",
    floorBody: "Revora is dense where it should be and quiet everywhere else. One place for each fact, status colours that mean something, and a guiding voice that tells you what is up next and what comes after.",
    floorPoints: [
      { title: "Up next, always", body: "The dashboard opens on the one thing that needs you first: a conflict, an approval, a hold that expires today." },
      { title: "Two roles, one screen", body: "Associates work their own inquiries. Directors see the whole floor, assign accounts and approve what needs approving." },
      { title: "Day and night", body: "A white daylight theme and a black-and-brass night theme, both designed rather than inverted." },
      { title: "Every action recorded", body: "Each email Revora sends, each check it runs and each decision a person makes is kept on the record, with the time it took." },
    ],
    groupEyebrow: "Made for hotel groups",
    groupTitle: "One property today. The portfolio next.",
    groupBody: "Each hotel keeps its own rooms, people and inbox. Group directors see across properties. Revora connects to the hotel's email and sign-in today, and to the property system when you are ready.",
    groupPoints: [
      "Per-property data, group-level reporting",
      "Sign-in through your identity provider",
      "Email through your own domain",
      "Property system integration on the roadmap",
    ],
    ctaTitle: "See it on your own inquiries.",
    ctaBody: "A pilot runs on one property with your real inbox. Your team keeps every decision; Revora does the reading.",
    ctaButton: "Sign in",
    ctaSecondary: "Read how it works",
  },
  product: {
    eyebrow: "The product",
    title: "From an email to a booking, with every step on screen.",
    lead: "This is the full walkthrough: an inquiry arrives, Revora reads it, checks the room, prepares the booking and the reply, and an associate decides. Then a second request wants the same night.",
    chaptersTitle: "What you are watching",
    screensEyebrow: "The screens",
    screensTitle: "Ten screens, one language.",
    screens: [
      { name: "Dashboard", body: "What needs you first, what Revora did today, this week on the calendar." },
      { name: "Inquiries", body: "The list, the original email, the extracted request and the recommendation, side by side." },
      { name: "Calendar", body: "Day, week and month by room. Confirm, decline, hold, reschedule and resolve conflicts from the card." },
      { name: "Sales", body: "Confirmed revenue, bookings, pipeline and targets, for one associate or the whole hotel." },
      { name: "Bookings", body: "Upcoming, holds, awaiting decision, past and cancelled, as a ledger." },
      { name: "Customers", body: "Every company that has asked for a room, who handles them, and what came of it." },
      { name: "Venues", body: "The rooms, what is booked in them, and how full the next month is." },
      { name: "Sent", body: "Every email that went out on the team's behalf, with its delivery state." },
      { name: "Activity", body: "Each inquiry Revora handled, step by step, with the time each step took." },
      { name: "Settings", body: "Your profile, the hotel, the workflow defaults, notifications, team and connections." },
    ],
  },
  how: {
    eyebrow: "How it works",
    title: "Six steps, under a minute, all on the record.",
    lead: "Every inquiry goes through the same pipeline. Each step is timed and logged, and the people on the floor see the result as a list of things to decide.",
    steps: [
      { k: "Received", body: "The hotel's inquiry address forwards to Revora. The email is stored with its headers and attachments." },
      { k: "Parsed", body: "The request is read for the date, time, guest count, room, catering, AV and rate. Each value is shown next to the sentence it came from." },
      { k: "Checked", body: "The requested room and time are checked against the calendar. Available, conflict, or unknown when the message is unclear." },
      { k: "Drafted", body: "A reply is written with the right room, numbers and the associate's sign-off. Alternatives are suggested when the room is taken." },
      { k: "Sent", body: "The acknowledgment goes to the customer within the minute. The drafted reply waits for the associate." },
      { k: "Calendar", body: "The booking is placed as prepared. It becomes real only when a person confirms it." },
    ],
    rolesEyebrow: "People",
    rolesTitle: "Who sees what.",
    roles: [
      { name: "Associate", body: "Their own inquiries, bookings and sales. Confirms, declines, offers another room, sends personal follow-ups." },
      { name: "Director of Sales", body: "The whole floor. Assigns accounts, approves what needs approval, sets targets, keeps the rooms." },
      { name: "Group", body: "Across properties: revenue, pipeline and conflicts per hotel, with one sign-in." },
    ],
    securityEyebrow: "Security and data",
    securityTitle: "Your emails stay yours.",
    security: [
      { title: "Sign-in", body: "Authentication runs through a dedicated identity provider with sessions, device management and SSO for groups. Revora stores roles, not passwords." },
      { title: "Email", body: "Mail is sent and received through your own domain. Every outbound message is kept with its delivery state." },
      { title: "Data", body: "Each property's data is isolated at the database level with row-level access rules. Group views read across properties only for group roles." },
      { title: "Classifier", body: "The reading of emails runs in a service you can host where you need it. Models are trained on your own labelled messages." },
      { title: "Record", body: "Every automated action and every human decision is logged with who, what and when, and is visible in the app." },
      { title: "Property system", body: "Integration with the property management system is on the roadmap and is designed as read-first: Revora will read rooms and availability before it ever writes a booking." },
    ],
    integrationsEyebrow: "Connections",
    integrationsTitle: "What it plugs into.",
    integrations: [
      { name: "Email", body: "Inbound inquiry address and outbound sending on your domain." },
      { name: "Identity", body: "Sign-in, sessions and SSO for your team." },
      { name: "Database", body: "Managed Postgres with per-property isolation." },
      { name: "Property system", body: "Rooms, rates and availability. Planned." },
    ],
  },
  pricing: {
    eyebrow: "Pricing",
    title: "Priced per property. Agreed before a pilot.",
    lead: "Three shapes, no surprise line items. Every plan includes the full product; what changes is how many properties and people are on it, and how deep the integrations go.",
    perMonth: "per property, per month",
    talk: "Let's talk",
    pilot: "Start with a pilot",
    tiers: [
      {
        name: "Single property",
        body: "One hotel, one sales team.",
        price: "",
        features: ["Unlimited inquiries", "Up to 10 associates", "Email and sign-in connected", "Both themes, both languages", "Email support"],
        cta: "Sign in",
      },
      {
        name: "Hotel group",
        body: "Several properties, one view.",
        price: "",
        featured: true,
        features: ["Everything in Single property", "Group director role", "Reporting across properties", "SSO through your identity provider", "Priority support"],
        cta: "Sign in",
      },
      {
        name: "Enterprise",
        body: "Your hosting, your integrations.",
        price: "",
        features: ["Everything in Hotel group", "Property system integration", "Classifier hosted in your region", "Custom data retention", "Named engineer"],
        cta: "Sign in",
      },
    ] as Tier[],
    faqTitle: "Questions people ask",
    faq: [
      { q: "Does Revora ever book a room on its own?", a: "No. It prepares the booking and the reply, and marks the slot as prepared on the calendar. A person confirms it." },
      { q: "What happens with an email it cannot read?", a: "It lands in Needs review with whatever was understood, the original message, and a note on what is missing. Nothing is guessed." },
      { q: "Can we use our own email domain?", a: "Yes. Inbound and outbound mail runs on your domain, and every message sent is kept with its delivery state." },
      { q: "How long is a pilot?", a: "Long enough to see a month of real inquiries, on one property. Pricing for the rollout is agreed before the pilot starts." },
    ],
  },
  demo: {
    title: "Recorded walkthrough",
    play: "Play",
    pause: "Pause",
    replay: "Replay",
    chapter: "Chapter",
    cursorHint: "Scrub",
    chapters: [
      { at: 0, title: "An inquiry arrives", body: "9:30 on a Tuesday. Halcyon Capital writes to the hotel's events address. Revora picks it up before anyone opens the inbox." },
      { at: 9, title: "The email is read", body: "Date, guests, room and catering are pulled out and shown next to the sentences they came from." },
      { at: 17, title: "The room is checked", body: "The Grand Ballroom is free on the 3rd. Revora says so and recommends preparing the booking." },
      { at: 24, title: "The booking is prepared", body: "The slot goes on the calendar as prepared, the acknowledgment is sent, and the reply is drafted for Sam." },
      { at: 31, title: "A person confirms", body: "Sam opens the calendar, reads the card, and confirms. Only now is the room booked." },
      { at: 39, title: "Two requests, one night", body: "Aster Foundation wants the same room on the same evening. Revora flags the conflict and suggests the Marble Room." },
      { at: 47, title: "On the record", body: "Five inquiries handled, every step timed. The team spent its morning deciding, not retyping." },
    ],
    captions: [
      { from: 0, to: 4.5, text: "Tuesday, 9:30. The dashboard is quiet." },
      { from: 4.5, to: 9, text: "A new email arrives. Revora starts work in the corner." },
      { from: 9, to: 13, text: "The inquiry is on the list, marked New." },
      { from: 13, to: 17, text: "Each field is lifted out of the message and shown beside it." },
      { from: 17, to: 20.5, text: "The Grand Ballroom is checked for the 3rd." },
      { from: 20.5, to: 24, text: "Free. Revora recommends preparing the booking." },
      { from: 24, to: 28, text: "The slot is placed on the calendar as prepared." },
      { from: 28, to: 31, text: "The acknowledgment went out at 9:31. The reply is drafted for Sam." },
      { from: 31, to: 36.5, text: "Sam opens the week and finds the prepared card." },
      { from: 36.5, to: 39, text: "Confirmed. The brief goes to Dana with Sam's name on it." },
      { from: 39, to: 43, text: "A second request wants the same room, the same night." },
      { from: 43, to: 47, text: "Conflict. Revora names the clash and suggests the Marble Room." },
      { from: 47, to: 52, text: "Five inquiries handled today, in 21 seconds of working time." },
    ],
  },
};

export type Dictionary = typeof en;
