import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Blog",
  description: "Writing by YiMing Han on startups, GTM, and life.",
  path: "/blog",
});

const textClass =
  "w-full max-w-4xl text-sm sm:text-base md:text-lg lg:text-xl";

const posts = [
  {
    date: "Feb 24 2026",
    title: "GTM Framework for Founders With 0 Customers",
    link: "/blog/gtm-framework-for-founders",
  },
  {
    date: "Dec 25 2025",
    title: "I booked a one way ticket to Taipei",
    link: "/blog/one-way-ticket-to-taipei",
  },
  {
    date: "Aug 30 2025",
    title: "Qutting, Again",
    link: "/blog/quitting-again",
  },
  {
    date: "Feb  6 2025",
    title: "Selling My First Startup",
    link: "/blog/selling-my-first-startup",
  },
];

export default function BlogPage() {
  return (
    <ul className={`${textClass} space-y-4 sm:space-y-1.5`}>
      {posts.map((post) => (
        <li
          key={post.link}
          className="flex flex-col sm:grid sm:grid-cols-[12ch_auto_1fr] sm:items-baseline sm:gap-x-[1ch]"
        >
          <span className="whitespace-pre text-xs text-slate-500 sm:text-[1em] sm:text-slate-800 dark:text-stone-400 sm:dark:text-stone-200">
            {post.date}
          </span>
          <span className="hidden sm:inline" aria-hidden="true">
            -
          </span>
          <a
            href={post.link}
            className="w-fit text-blue-500 hover:text-blue-700 hover:underline"
          >
            {post.title}
          </a>
        </li>
      ))}
    </ul>
  );
}
