const textClass =
  "w-full max-w-4xl text-sm sm:text-base md:text-lg lg:text-xl";

const projectGroups = [
  {
    year: "2026",
    items: [
      {
        name: "Onsen Retreat",
        href: "https://onsen-retreat.com/",
        description: "Flying strangers to Japan",
      },
      {
        name: "TalkBetterApp",
        href: "https://www.talkbetterapp.com/",
        description: "Your Personal Speaking Coach",
      },
      {
        name: "Locus",
        href: "https://www.uselocus.app/",
        description: "Take control your attention",
      },
      {
        name: "CallCow",
        href: "https://www.callcow.ai/",
        description: "Simple Voice AI Workflows",
      },
      {
        name: "Swish AI App",
        href: "https://www.swishai.app/",
        description: "BasketBall Coach In Your Pocket",
      },
      {
        name: "InboundCat",
        href: "https://inboundcat.com/",
        description: "Drop-in lead capture for your website",
      },
    ],
  },
  {
    year: "2025",
    items: [
      {
        name: "AnyEnrich",
        href: "https://www.anyenrich.com/",
        description: "Enrich Anything with one API Call",
      },
      {
        name: "Indie Invoice",
        href: "https://indieinvoice.io/",
        description: "Invoicing for freelancers",
      },
      {
        name: "Card Vin",
        href: "https://card.vin/",
        description: "Digital cards for digital homies",
      },
    ],
  },
];

const pastWork = [
  {
    role: "Toronto Eng Team Lead",
    company: "Landbase",
    href: "https://www.landbase.com/",
  },
  {
    role: "CTO",
    company: "LavaReach (Exited)",
    href: "https://www.lavareach.com/",
  },
  {
    role: "Bitmoji Sticker's Team Lead",
    company: "Snap",
    href: "https://www.snapchat.com/",
  },
  {
    role: "Android Lead",
    company: "Modiface",
    href: "https://www.modiface.com/",
  },
  {
    role: "Android Lead",
    company: "Nanoleaf",
    href: "https://www.nanoleaf.com/",
  },
];

export default function HomePage() {
  return (
    <>
      <p className={textClass}>
        Hi 👋 I&apos;m YiMing, a senior software architect and independent
        consultant.
      </p>

      <section className={textClass}>
        <h2>Personal / Work Projects</h2>
        {projectGroups.map((group) => (
          <div key={group.year} className="mt-3 sm:mt-4">
            <h3 className="text-slate-500 sm:text-inherit dark:text-stone-400 sm:dark:text-inherit">
              {group.year}
            </h3>
            <ul className="mt-1 space-y-2 sm:mt-0.5 sm:space-y-0.5">
              {group.items.map((item) => (
                <li
                  key={item.name}
                  className="flex flex-col sm:grid sm:grid-cols-[14ch_auto_1fr] sm:items-baseline sm:gap-x-[1ch]"
                >
                  <a
                    className="w-fit text-blue-500 hover:text-blue-700 hover:underline"
                    target="_blank"
                    rel="noopener noreferrer"
                    href={item.href}
                  >
                    {item.name}
                  </a>
                  <span className="hidden sm:inline" aria-hidden="true">
                    -
                  </span>
                  <span className="text-slate-600 sm:text-inherit dark:text-stone-400 sm:dark:text-inherit">
                    {item.description}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      <section className={textClass}>
        <div className="flex items-baseline justify-between gap-4 sm:grid sm:grid-cols-[29ch_1fr] sm:gap-x-[1ch]">
          <h2>Past Work</h2>
          <a
            className="w-fit text-blue-500 hover:text-blue-700 hover:underline"
            target="_blank"
            rel="noopener noreferrer"
            href="https://docs.google.com/document/d/1x1wSE6D1A_cip8ohrFrKAg6kUgHyhMN5/"
          >
            [my resume]
          </a>
        </div>
        <ul className="mt-1.5 space-y-1.5 sm:mt-0.5 sm:space-y-0.5">
          {pastWork.map((item) => (
            <li
              key={`${item.role}-${item.company}`}
              className="flex flex-wrap items-baseline gap-x-[1ch] sm:grid sm:grid-cols-[29ch_1fr] sm:gap-x-[1ch]"
            >
              <span>{item.role}</span>
              <span>
                @{" "}
                <a
                  className="text-blue-500 hover:text-blue-700 hover:underline"
                  target="_blank"
                  rel="noopener noreferrer"
                  href={item.href}
                >
                  {item.company}
                </a>
              </span>
            </li>
          ))}
        </ul>
      </section>

      <section className={textClass}>
        <h2>Contact</h2>
        <p className="mt-1">
          Need some consulting work?
          <br />
          Work with me{" "}
          <a
            className="text-blue-500 hover:text-blue-700 hover:underline"
            href="/consulting"
          >
            here
          </a>
        </p>
      </section>
    </>
  );
}
