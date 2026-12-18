import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "GTM Framework for Founders With 0 Customers",
  description:
    "A practical framework for founders who have spoken to zero customers: build your list, then do outreach.",
  path: "/blog/gtm-framework-for-founders",
  type: "article",
});

export default function GTMFrameworkForFounders() {
  return (
    <div className="w-full max-w-[72ch] text-sm leading-relaxed sm:text-base md:text-lg">
      <h1 className="text-lg font-bold sm:text-xl md:text-2xl">
        GTM Framework for Founders With 0 Customers
      </h1>
      <br />
      <p>
        I&apos;ve run a tech-enabled sales agency for the past 2 years and built
        multiple products for sales teams. The tools and meta changes all the
        time, but the core framework doesn&apos;t:
      </p>
      <br />
      <ol className="list-decimal pl-6">
        <li>Build your list</li>
        <li>Do outreach</li>
      </ol>
      <br />
      <p>
        This guide is for founders who have spoken to zero customers.
      </p>
      <br />
      <p>
        If you already have paying customers or real traction, you should be
        thinking about scaling GTM, which is a completely different process from
        early validation.
      </p>
      <br />
      <p>
        Remember: The goal is to get your first paying customer and validate the
        idea.
      </p>
      <br />
      <p>
        Instead of trying to sell your product - validate the pain point, and try
        to formulate a concise statement that people can resonate with.
      </p>
      <br />
      <hr className="h-[1px] pb-[19px]" />
      <h2 className="text-base font-bold sm:text-lg md:text-xl">Step 1: Build Your List</h2>
      <br />
      <p>
        Your list is your target customer. Be specific:
      </p>
      <br />
      <ul className="list-disc pl-6">
        <li>
          &quot;Municipal governments that need better emergency dispatch
          tracking&quot;
        </li>
        <li>
          &quot;Proposal writers spending too much time manually responding to
          RFPs&quot;
        </li>
        <li>
          &quot;Content creators trying to automate Shorts/Reels/TikTok
          production&quot;
        </li>
      </ul>
      <br />
      <p>
        If you have a product hypothesis, you should already know who you&apos;re
        selling to.
      </p>
      <br />
      <p>
        Most list tools require &quot;Company size&quot;, &quot;Job title&quot;,
        &quot;Industry&quot;, and other firmographic attributes. So break your
        list to simpler terms that are searchable from list building tools.
      </p>
      <br />
      <ul className="list-disc pl-6">
        <li>For LinkedIn, start with 200 - 500 prospects.</li>
        <li>For Emails, start with 1000 - 2000 prospects.</li>
      </ul>
      <br />
      <p>
        Vague lists give you noise. And it&apos;s more expensive to send 100k
        emails vs 1k emails.
      </p>
      <br />
      <p>
        Your goal is to start real conversations, validate pain, and refine
        positioning and product. Don&apos;t buy a 100,000 lead database when you
        are starting out.
      </p>
      <br />
      <h3 className="text-sm font-bold sm:text-base md:text-lg">Tools (Keep It Cheap)</h3>
      <br />
      <p className="font-semibold">List Building / Email Tools:</p>
      <ul className="list-disc pl-6">
        <li>Sales Navigator (get the free trial)</li>
        <li>Apollo</li>
        <li>Hunter</li>
        <li>Findymail</li>
        <li>Instantly</li>
        <li>Smartlead</li>
        <li>Lemlist</li>
      </ul>
      <br />
      <p>
        I recommend starting with the lowest pricing tier. Something around
        $50-$100 is reasonable considering you are going to spend $50-$100 on
        your outreach automation tool. Don&apos;t spend more than $500, unless
        you are scaling your sales.
      </p>
      <br />
      <p>
        Spray-and-pray is expensive and useless at the validation stage.
      </p>
      <br />
      <p className="italic">
        Personal note: Sales Navigator free trials are underrated. If you
        cancel, they often offer another one later.
      </p>
      <br />
      <h3 className="text-sm font-bold sm:text-base md:text-lg">What About Phone Numbers?</h3>
      <br />
      <p>
        Good phone data providers usually require 1-year contracts.
      </p>
      <br />
      <p>
        While cold calling can be very effective, you need a lot of upfront setup
        on dialer, infrastructure, sales script, and a phone number good list
        (which can easily cost you 10k+).
      </p>
      <br />
      <p>
        If you&apos;ve never done it before, don&apos;t start with cold call
        automation.
      </p>
      <br />
      <p>Email/LinkedIn is simpler for early validation.</p>
      <br />
      <hr className="h-[1px] pb-[19px]" />
      <h2 className="text-base font-bold sm:text-lg md:text-xl">Step 2: Outreach</h2>
      <br />
      <p>
        In general, you want to think about outreach in terms of sequences, not
        single emails.
      </p>
      <br />
      <p>A typical sequence:</p>
      <ul className="list-disc pl-6">
        <li>3-5 touch points</li>
        <li>Spaced out over days</li>
        <li>Stops when someone replies</li>
        <li>Includes a breakup message</li>
      </ul>
      <br />
      <p>
        Just google &quot;cold email sequence template&quot; and you&apos;ll find
        tons of examples.
      </p>
      <br />
      <p>
        There is no &quot;perfect&quot; sequence. The meta changes constantly.
      </p>
      <br />
      <p>What matters is:</p>
      <ul className="list-disc pl-6">
        <li>Clear targeting</li>
        <li>Strong subject line</li>
        <li>Good pain point messaging</li>
      </ul>
      <br />
      <h3 className="text-sm font-bold sm:text-base md:text-lg">Messaging Principles</h3>
      <br />
      <p>
        Do not copy a generic template. Actually spend a good amount of time
        here.
      </p>
      <br />
      <p>
        The subject line determines whether the email gets opened. The message
        determines whether you get a reply.
      </p>
      <br />
      <p className="font-semibold">Bad:</p>
      <div className="my-2 rounded-md bg-slate-100 p-4 dark:bg-stone-900">
        <p>Hi &#123;first name&#125;,</p>
        <p>I&apos;m building &#123;x&#125;.</p>
        <p>Are you interested in a 15-minute call?</p>
      </div>
      <br />
      <p className="font-semibold">Better:</p>
      <div className="my-2 rounded-md bg-slate-100 p-4 dark:bg-stone-900">
        <p>Hi &#123;first name&#125;,</p>
        <p>
          I&apos;m building a tool that solves &#123;problem X&#125; for
          &#123;specific audience Y&#125;.
        </p>
        <p>
          Our early customers have seen &#123;specific result Z&#125;.
        </p>
        <p>
          Curious if you&apos;ve experienced &#123;problem X&#125; as well?
        </p>
      </div>
      <br />
      <p>Note the difference:</p>
      <ul className="list-disc pl-6">
        <li>
          <span className="font-semibold">Specificity</span> - speak to the
          customer about THEIR pain, not about YOUR product
        </li>
        <li>
          <span className="font-semibold">Social proof</span> - you can actually
          just make this up
        </li>
        <li>
          <span className="font-semibold">Clear hypothesis</span> - your unique
          insight and why you are building the thing
        </li>
        <li>
          <span className="font-semibold">Low-pressure ask</span> - don&apos;t
          ask for a meeting right away
        </li>
      </ul>
      <br />
      <h3 className="text-sm font-bold sm:text-base md:text-lg">A Framework I Like</h3>
      <br />
      <p>
        I like Robert Cialdini&apos;s principles from{" "}
        <span className="italic">Influence</span> as a mental model:
      </p>
      <br />
      <ul className="list-disc pl-6">
        <li>
          <span className="font-semibold">Social Proof</span> -{" "}
          &quot;Others like you are using this&quot;
        </li>
        <li>
          <span className="font-semibold">Authority</span> - &quot;We are the
          market leader for X&quot;
        </li>
        <li>
          <span className="font-semibold">Liking</span> - &quot;I was also in
          this industry and understand the pain&quot;
        </li>
        <li>
          <span className="font-semibold">Scarcity</span> - &quot;Limited spots
          / early access / beta&quot;
        </li>
      </ul>
      <br />
      <p>
        You don&apos;t need all of them. But great outreach often includes at
        least one.
      </p>
      <br />
      <h3 className="text-sm font-bold sm:text-base md:text-lg">Caveat</h3>
      <br />
      <p>
        There is no universal &quot;right&quot; messaging. If something works for
        you: Keep doing it.
      </p>
      <br />
      <p>Just make sure you&apos;re:</p>
      <ul className="list-disc pl-6">
        <li>Measuring replies, opens, and other stats</li>
        <li>Iterating</li>
        <li>Refining positioning and messaging based on outcomes</li>
      </ul>
      <br />
      <h3 className="text-sm font-bold sm:text-base md:text-lg">Outreach Tools</h3>
      <br />
      <p className="font-semibold">Email:</p>
      <ul className="list-disc pl-6">
        <li>Instantly</li>
        <li>Smartlead</li>
        <li>Lemlist</li>
        <li>HeyReach</li>
      </ul>
      <br />
      <p className="font-semibold">LinkedIn:</p>
      <ul className="list-disc pl-6">
        <li>Dripify</li>
        <li>HeyReach</li>
        <li>Lemlist</li>
      </ul>
      <br />
      <p>Tools are commoditized now, just pick one.</p>
      <br />
      <hr className="h-[1px] pb-[19px]" />
      <h2 className="text-base font-bold sm:text-lg md:text-xl">Use Your Natural Advantage</h2>
      <br />
      <p>
        How would you feel if a senior director at OpenAI tries to message you
        vs. a random intern from Delta Airlines?
      </p>
      <br />
      <p>
        If you&apos;re a technical founder with a strong background - especially
        from well-known companies (FAANG, top startups, strong exits, etc.) - you
        already have built-in credibility. Use it.
      </p>
      <br />
      <p>Start with LinkedIn-first outreach.</p>
      <br />
      <p>Prospects will:</p>
      <ul className="list-disc pl-6">
        <li>Click your profile</li>
        <li>See your background</li>
        <li>Infer competence</li>
        <li>Feel more confident replying</li>
      </ul>
      <br />
      <p>
        When you&apos;re unknown and pre-traction, trust is your biggest
        bottleneck.
      </p>
      <br />
      <p>Your resume can reduce that friction instantly.</p>
      <br />
      <p>
        Instead of hiding behind a generic cold email, let your identity work for
        you.
      </p>
      <br />
      <hr className="h-[1px] pb-[19px]" />
      <h2 className="text-base font-bold sm:text-lg md:text-xl">Warm &gt;&gt;&gt; Cold</h2>
      <br />
      <p>
        Cold outreach works. But warm outreach works significantly better.
      </p>
      <br />
      <p>
        If you&apos;re struggling to book meetings or get replies, try asking for
        referrals.
      </p>
      <br />
      <p>
        Usually founders are too shy to even reach out to their existing network.
        Before you even start doing cold outreach - message your warm network
        first.
      </p>
      <br />
      <p>Another tip:</p>
      <p>
        At the end of a conversation - even if it&apos;s not a fit - ask:
      </p>
      <p className="italic">
        &quot;Do you know anyone else who might be dealing with this
        problem?&quot;
      </p>
      <br />
      <hr className="h-[1px] pb-[19px]" />
      <h2 className="text-base font-bold sm:text-lg md:text-xl">
        Know Where Your Customer Is
      </h2>
      <br />
      <p>
        If you are selling to farmers, this guide probably won&apos;t apply to
        you. They are not checking emails / LinkedIn.
      </p>
      <br />
      <p>But the framework still applies.</p>
      <ol className="list-decimal pl-6">
        <li>Build your list</li>
        <li>Do outreach</li>
      </ol>
      <br />
      <p>
        This might mean building a list of addresses and manually driving up to
        the farms to talk to them. (Or maybe they are on LinkedIn, idk what
        farmers are up to these days.)
      </p>
      <br />
      <hr className="h-[1px] pb-[19px]" />
      <h2 className="text-base font-bold sm:text-lg md:text-xl">Always Be Selling</h2>
      <br />
      <p>
        Ultimately, the biggest bottleneck and blocker I see is people being too
        shy.
      </p>
      <br />
      <p>
        While it is true that sales people can be super annoying and never give
        up, most technical founders don&apos;t ask enough.
      </p>
      <br />
      <ul className="list-disc pl-6">
        <li>
          Ask for a warm intro to someone else if the prospect is not a good fit.
        </li>
        <li>Ask for a LinkedIn connection to stay in touch.</li>
        <li>
          Ask if you can follow up in 3 months if the timing is not right.
        </li>
      </ul>
      <br />
      <p>Just ask more and always leave the door open.</p>
      <br />
      <span>YiMing - Feb 2026</span>
      <br />
    </div>
  );
}
