export type PostBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "quote"; text: string }
  | { type: "list"; items: string[] };

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  author: string;
  authorRole: string;
  date: string;
  readTime: string;
  featured?: boolean;
  content: PostBlock[];
};

export const postCategories = [
  "All",
  "IT Strategy",
  "Cybersecurity",
  "Cloud",
  "Web Development",
  "Tech Trends",
];

export const posts: Post[] = [
  {
    slug: "signs-business-outgrown-it-infrastructure",
    title: "5 Signs Your Business Has Outgrown Its IT Infrastructure",
    excerpt:
      "Slow networks, aging servers and growing security gaps — here's how to tell when your IT is holding your business back, and what to do about it.",
    category: "IT Strategy",
    author: "Miguel Solano",
    authorRole: "Founder & CEO",
    date: "2026-07-28",
    readTime: "6 min read",
    featured: true,
    content: [
      {
        type: "p",
        text: "Every growing business eventually hits the same wall: the systems that served you perfectly at 10 employees start groaning at 50. What was once 'good enough' quietly becomes the bottleneck limiting your team, your customers and your revenue.",
      },
      {
        type: "p",
        text: "The problem is that infrastructure decay is rarely dramatic. It's a slow fade — a few extra seconds here, an occasional outage there. By the time it's obvious, you've already been losing productivity for months. Here are five warning signs worth acting on early.",
      },
      { type: "h2", text: "1. Your team waits on technology instead of working with it" },
      {
        type: "p",
        text: "If employees routinely wait minutes for files to open, applications to load or the network to respond, that's not an inconvenience — it's a payroll tax. Multiply those seconds across a team and a year, and outdated infrastructure can quietly consume thousands of working hours.",
      },
      { type: "h2", text: "2. Downtime has become a recurring calendar event" },
      {
        type: "p",
        text: "The occasional outage is normal. Weekly ones are not. If server restarts, Wi-Fi dropouts or application crashes have become part of your routine, your infrastructure is sending you a message: it's running beyond its safe capacity.",
      },
      { type: "h2", text: "3. Security patches are piling up" },
      {
        type: "p",
        text: "Legacy hardware eventually stops receiving vendor updates. Every unpatched device is a door left unlocked. If you have systems that can no longer be updated — or updates keep getting deferred because they break something — you're carrying real risk.",
      },
      { type: "h2", text: "4. Your data is scattered and unrecoverable" },
      {
        type: "p",
        text: "Files spread across laptops, USBs and personal drives are not a backup strategy. If you can't answer 'how fast could we recover from a total loss?' with confidence, your business continuity plan needs serious attention.",
      },
      { type: "h2", text: "5. Scaling means starting over every time" },
      {
        type: "p",
        text: "New branch? New hire wave? New product line? If every growth step triggers a painful IT scramble, your infrastructure isn't scaling with you — it's being duct-taped together.",
      },
      {
        type: "quote",
        text: "The best time to modernize your IT was two years ago. The second best time is before the next outage.",
      },
      { type: "h2", text: "What to do next" },
      {
        type: "p",
        text: "Start with an honest assessment. At SOLOTECH, we begin every engagement with a free infrastructure audit: we map your hardware, network, security posture and recovery plans, then deliver a prioritized roadmap — what to fix now, what to plan for, and what to leave alone.",
      },
      {
        type: "list",
        items: [
          "Map every device, application and data store",
          "Identify single points of failure",
          "Prioritize by business impact, not IT preference",
          "Modernize in phases to control cost and risk",
        ],
      },
      {
        type: "p",
        text: "Growth should feel like acceleration, not friction. If your technology is slowing you down, let's talk about an infrastructure that grows with you.",
      },
    ],
  },
  {
    slug: "cybersecurity-essentials-small-business-2026",
    title: "Cybersecurity Essentials Every Small Business Needs in 2026",
    excerpt:
      "Small businesses are the #1 target for cybercriminals — and most attacks succeed through basic gaps. These ten essentials close the door.",
    category: "Cybersecurity",
    author: "Ariane Cruz",
    authorRole: "Head of Security",
    date: "2026-07-14",
    readTime: "8 min read",
    content: [
      {
        type: "p",
        text: "Here's an uncomfortable truth: 43% of cyberattacks now target small businesses, yet only 14% consider themselves prepared. Attackers know SMBs often lack enterprise-grade defenses — and they automate their attacks to exploit exactly that.",
      },
      {
        type: "p",
        text: "The good news? You don't need a Fortune 500 security budget. You need the fundamentals done consistently. Here's what we recommend to every SMB client.",
      },
      { type: "h2", text: "The non-negotiables" },
      {
        type: "list",
        items: [
          "Multi-factor authentication on every account that supports it",
          "Endpoint protection (EDR) on all laptops and desktops",
          "Automatic, tested backups — including offline copies",
          "Email filtering that blocks phishing and spoofing",
          "A modern firewall with active threat intelligence",
        ],
      },
      { type: "h2", text: "The often-forgotten layer: people" },
      {
        type: "p",
        text: "Roughly 68% of breaches involve a human element. A short, monthly security awareness program — spotting phishing, creating strong passphrases, reporting incidents — delivers more protection per peso than almost any tool.",
      },
      {
        type: "quote",
        text: "Security isn't a product you buy. It's a habit your organization builds.",
      },
      { type: "h2", text: "Have a plan for the day something goes wrong" },
      {
        type: "p",
        text: "Every business should have a one-page incident response plan: who to call, what to disconnect first, how to restore from backups, and how to communicate with customers. Companies with a tested plan recover twice as fast and lose half as much.",
      },
      {
        type: "p",
        text: "At SOLOTECH, our security team audits your posture, closes the gaps and trains your team — so you can run your business without lying awake at night.",
      },
    ],
  },
  {
    slug: "cloud-vs-on-premise-choosing-right-path",
    title: "Cloud vs. On-Premise: Choosing the Right Path for Your Data",
    excerpt:
      "The cloud isn't always the answer — and on-premise isn't obsolete. A practical framework for deciding where your workloads belong.",
    category: "Cloud",
    author: "Miguel Solano",
    authorRole: "Founder & CEO",
    date: "2026-06-30",
    readTime: "7 min read",
    content: [
      {
        type: "p",
        text: "Few IT decisions carry more weight than where your data lives. Get it right and you gain flexibility and savings; get it wrong and you're paying for it in cost, latency or lock-in for years.",
      },
      { type: "h2", text: "When the cloud wins" },
      {
        type: "list",
        items: [
          "Variable or unpredictable workloads",
          "Fast-growing teams that need to scale quickly",
          "Limited in-house IT staff",
          "Disaster recovery and geographic redundancy needs",
        ],
      },
      { type: "h2", text: "When on-premise still makes sense" },
      {
        type: "list",
        items: [
          "Strict data-sovereignty or compliance requirements",
          "Latency-sensitive applications (manufacturing, trading)",
          "Stable, predictable workloads you can size precisely",
          "Existing hardware investments with useful life remaining",
        ],
      },
      { type: "h2", text: "The hybrid reality" },
      {
        type: "p",
        text: "For most mid-size businesses, the honest answer is 'both'. Identity and collaboration in the cloud, legacy and sensitive workloads on-premise, connected by a well-engineered network. The art is deciding what goes where — and that's where a partner helps.",
      },
      {
        type: "quote",
        text: "The cloud is a strategy, not a destination. Choose workloads, not ideologies.",
      },
      {
        type: "p",
        text: "SOLOTECH's cloud architects run a workload-placement assessment: we score each of your systems against cost, compliance, latency and risk, then map the migration path that fits your business.",
      },
    ],
  },
  {
    slug: "managed-it-support-saves-more-than-costs",
    title: "How Managed IT Support Saves You More Than It Costs",
    excerpt:
      "The math surprises most business owners: proactive IT support isn't an expense — it's one of the highest-ROI investments you can make.",
    category: "IT Strategy",
    author: "Carlo Reyes",
    authorRole: "Service Delivery Manager",
    date: "2026-06-12",
    readTime: "5 min read",
    content: [
      {
        type: "p",
        text: "Ask a business owner what IT costs them and they'll point to the invoice. But the real cost of IT is hidden in downtime, lost sales, delayed projects and emergency repairs — the things nobody budgets for.",
      },
      { type: "h2", text: "The hidden economics of break-fix IT" },
      {
        type: "list",
        items: [
          "Emergency rates run 2–3× regular service fees",
          "Downtime costs SMBs an average of $4,200 per hour",
          "Unplanned outages disrupt clients and damage trust",
          "Aging hardware fails more often, compounding costs",
        ],
      },
      { type: "h2", text: "What proactive support actually changes" },
      {
        type: "p",
        text: "Managed IT flips the model. Instead of paying to fix problems, you pay a flat fee to prevent them — with monitoring that catches failures before they happen, patches that close vulnerabilities early, and a helpdesk your team can actually reach.",
      },
      {
        type: "quote",
        text: "Our clients see downtime drop by up to 70% in the first six months of managed support.",
      },
      {
        type: "p",
        text: "That reliability compounds: fewer emergency invoices, longer hardware life, higher team output, and IT costs that are finally predictable. For most businesses, the flat monthly fee pays for itself in prevented downtime alone.",
      },
      {
        type: "p",
        text: "Curious what managed support would look like for your operation? We'll run the numbers with you — no obligation, just math.",
      },
    ],
  },
  {
    slug: "future-of-networking-wifi-7-and-beyond",
    title: "The Future of Networking: Wi-Fi 7 and Beyond",
    excerpt:
      "Wi-Fi 7 is here, and it's not just faster — it's smarter. What the new standard means for offices, warehouses and everything connected.",
    category: "Tech Trends",
    author: "Danica Lim",
    authorRole: "Network Engineer",
    date: "2026-05-25",
    readTime: "6 min read",
    content: [
      {
        type: "p",
        text: "Every new Wi-Fi standard gets marketed as 'revolutionary', but Wi-Fi 7 (802.11be) genuinely earns the word. It's the first standard designed for an era where dozens of devices per person are the norm — not the exception.",
      },
      { type: "h2", text: "What Wi-Fi 7 actually delivers" },
      {
        type: "list",
        items: [
          "Up to 46 Gbps theoretical throughput — 4.8× Wi-Fi 6",
          "320 MHz ultra-wide channels for dense environments",
          "Multi-Link Operation: one device, multiple simultaneous bands",
          "Lower latency that rivals wired connections",
        ],
      },
      { type: "h2", text: "What this means for your business" },
      {
        type: "p",
        text: "For offices, it means conference rooms where video never stutters and cloud apps feel local. For warehouses and factories, it means reliable coverage for scanners, robots and IoT sensors in environments that used to defeat Wi-Fi entirely.",
      },
      {
        type: "quote",
        text: "The goal of Wi-Fi 7 isn't speed for its own sake — it's making wireless as boring and dependable as a cable.",
      },
      { type: "h2", text: "Should you upgrade now?" },
      {
        type: "p",
        text: "If you're building or renovating a space, absolutely — Wi-Fi 7 access points are backward compatible, so you can adopt gradually. If your Wi-Fi 6 network still meets demand, upgrade at your next refresh cycle instead. Either way, plan your cabling for 10G uplinks now; the backhaul matters as much as the radios.",
      },
      {
        type: "p",
        text: "SOLOTECH's networking team designs and deploys Wi-Fi 7 infrastructure — from site survey to full rollout — for offices, campuses and warehouses.",
      },
    ],
  },
  {
    slug: "building-scalable-web-apps-guide",
    title: "Building Scalable Web Apps: A Guide for Growing Businesses",
    excerpt:
      "Your web app shouldn't collapse when business doubles. The architecture decisions that keep you fast — from day one to year five.",
    category: "Web Development",
    author: "Renz Valdez",
    authorRole: "Lead Web Developer",
    date: "2026-05-08",
    readTime: "7 min read",
    content: [
      {
        type: "p",
        text: "Every successful web app eventually meets its scaling moment: a launch, a viral campaign, or a busy season that multiplies traffic overnight. The apps that survive aren't luckier — they were built with growth in mind from the first commit.",
      },
      { type: "h2", text: "Start with boring, proven foundations" },
      {
        type: "list",
        items: [
          "A stateless backend that can run on multiple servers",
          "A database with proper indexing and connection pooling",
          "Caching at every layer: CDN, HTTP, application, query",
          "Background queues for anything that isn't instant",
        ],
      },
      { type: "h2", text: "Design for horizontal, not just vertical, growth" },
      {
        type: "p",
        text: "Vertical scaling (a bigger server) has a ceiling. Horizontal scaling (more servers) has a roadmap. Containers, load balancers and managed databases let you add capacity on demand — and remove it when the spike passes.",
      },
      { type: "h2", text: "Measure before you optimize" },
      {
        type: "p",
        text: "Scalability work without monitoring is guesswork. Instrument your app from day one: request times, error rates, database queries, queue depth. When growth comes, your metrics tell you exactly what to fix first.",
      },
      {
        type: "quote",
        text: "The cheapest scaling decision is the one you make before launch.",
      },
      {
        type: "p",
        text: "At SOLOTECH, every web app we ship includes monitoring, automated backups and a scaling playbook — because 'it works on my machine' was never the bar.",
      },
    ],
  },
];
