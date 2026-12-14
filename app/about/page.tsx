import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Award } from "lucide-react";
import { LuxuryFooter, LuxuryHeader } from "@/components/EditorialChrome";

interface AchievementItem {
  index: string;
  eyebrow: string;
  title: string;
  organizer: string;
  year: string;
  description: string;
  highlights: string[];
  image: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
  mediaFirstDesktop: boolean;
}

const ACHIEVEMENTS: AchievementItem[] = [
  {
    index: "01",
    eyebrow: "National Honours · IIT Delhi",
    title: "Top 15 in India — SBI Youth Ideathon 2025",
    organizer: "Think Startup · State Bank of India · MEPSC",
    year: "2025",
    description:
      "Ranked among the Top 15 teams in India at the SBI College Youth Ideathon 2025 hosted at IIT Delhi and organized by Think Startup. Team Reality Loops earned the Gold Medal, ₹20,000 cash prize, and the official \"Future Founder\" title.",
    highlights: ["Top 15 in India", "Gold Medal", "₹20,000 Prize", "'Future Founder' Title"],
    image: "/achievements/sbi-youth-ideathon-2025.jpg",
    width: 752,
    height: 750,
    alt: "Team Reality Loops from Lovely Professional University receiving the Top 15 India ₹20,000 award cheque at SBI College Youth Ideathon 2025 at IIT Delhi organized by Think Startup and MEPSC",
    caption: "Team Reality Loops on stage at IIT Delhi — SBI College Youth Ideathon 2025 (Top 15 India).",
    mediaFirstDesktop: false,
  },
  {
    index: "02",
    eyebrow: "National Startup Finale · IIT Bombay",
    title: "Top 40 Nationwide — Build Fest 2025",
    organizer: "Hack2Skill · Google FlutterFlow · IIT Bombay",
    year: "2025",
    description:
      "Selected into the Top 40 Nationwide finalists out of more than 1,000+ startups for the Google FlutterFlow and Google Cloud Build Fest 2025 hackathon powered by Hack2Skill at IIT Bombay, presenting Reality Loops' spatial analytics and AR workflow.",
    highlights: ["Top 40 Nationwide", "1,000+ Startups", "Google FlutterFlow Hackathon", "IIT Bombay"],
    image: "/achievements/build-fest-2025.jpg",
    width: 1024,
    height: 954,
    alt: "Reality Loops founders presenting their AR analytics dashboard live on stage at Google FlutterFlow Build Fest 2025 finale at IIT Bombay powered by Hack2Skill",
    caption: "Pitching Reality Loops at the Build Fest '25 national finale, IIT Bombay.",
    mediaFirstDesktop: true,
  },
  {
    index: "03",
    eyebrow: "Inter-University Finale · Seed Offer",
    title: "1st Runner-Up — Tech Forge 2025",
    organizer: "SMG Electric Scooters Ltd · 13+ Universities",
    year: "2025",
    description:
      "Secured 1st Runner-Up across competing engineering teams from 13+ universities at Tech Forge 2025, receiving the podium trophy alongside a ₹7.5L seed funding offer from SMG Electric Scooters Ltd.",
    highlights: ["1st Runner-Up", "13+ Universities", "₹7.5L Seed Funding Offer", "Finalist Trophy"],
    image: "/achievements/tech-forge-2025.jpg",
    width: 1024,
    height: 575,
    alt: "Team Reality Loops holding trophies and award letter on stage after winning 1st Runner-Up at Tech Forge 2025 sponsored by SMG Electric Scooters Ltd",
    caption: "Award presentation after securing 1st Runner-Up and ₹7.5L seed offer at Tech Forge 2025.",
    mediaFirstDesktop: false,
  },
  {
    index: "04",
    eyebrow: "Institutional Excellence · 2025–26",
    title: "LPU Hi Flyers — Tech Innovation Recognition",
    organizer: "Lovely Professional University (NAAC A++)",
    year: "2025–26",
    description:
      "Honoured at LPU Hi Flyers (2025–26), where high-performing student innovators receive ceremonial trophies from Lovely Professional University Pro Chancellor Dr. (Col.) Rashmi Mittal for sustained excellence and dedication to technology innovation.",
    highlights: ["LPU Hi Flyers", "Pro Chancellor Honour", "Tech Innovation Trophy"],
    image: "/achievements/lpu-hi-flyers.jpg",
    width: 1024,
    height: 681,
    alt: "Reality Loops builders honoured on stage with trophies by LPU Pro Chancellor Dr. (Col.) Rashmi Mittal at LPU Hi Flyers 2025-26",
    caption: "LPU Hi Flyers 2025–26 ceremony with LPU Pro Chancellor Dr. (Col.) Rashmi Mittal.",
    mediaFirstDesktop: true,
  },
  {
    index: "05",
    eyebrow: "Semester Honours · Excellence Beyond Campus",
    title: "LPU Achievers Meet — Campus Honours",
    organizer: "Lovely Professional University",
    year: "2025–26",
    description:
      "Recognised at the semesterly Achievers Meet celebrating top student founders and competition winners across the university, sharing the stage with LPU Pro Chancellor Dr. (Col.) Rashmi Mittal.",
    highlights: ["Achievers Meet", "Every-Semester Honour", "Pro Chancellor Stage Recognition"],
    image: "/achievements/lpu-achievers-meet.jpg",
    width: 1048,
    height: 570,
    alt: "Group of top-performing student achievers standing with certificates and trophies alongside LPU Pro Chancellor Dr. (Col.) Rashmi Mittal at LPU Achievers Meet",
    caption: "LPU Achievers Meet — sharing the recognition stage with Dr. (Col.) Rashmi Mittal.",
    mediaFirstDesktop: false,
  },
];

const KEY_MILESTONES = [
  { metric: "Top 15 India", detail: "SBI Youth Ideathon '25 · IIT Delhi" },
  { metric: "Top 40 / 1,000+", detail: "Build Fest '25 · IIT Bombay" },
  { metric: "₹7.5L Seed Offer", detail: "Tech Forge '25 · 1st Runner-Up" },
  { metric: "LPU Hi Flyers", detail: "Pro Chancellor Innovation Honour" },
];

export const metadata: Metadata = {
  title: "About Us & Achievements — Spatial Commerce, IIT Finals & Awards",
  description:
    "Discover Reality Loops' story and national recognition: Top 15 India at SBI Youth Ideathon 2025 (IIT Delhi), Top 40 Nationwide at Build Fest 2025 (IIT Bombay), 1st Runner-Up at Tech Forge 2025 with ₹7.5L seed funding offer, and LPU Hi Flyers & Achievers Meet honours.",
  keywords: [
    "Reality Loops",
    "Reality Loops About Us",
    "Reality Loops achievements",
    "SBI Youth Ideathon 2025 IIT Delhi",
    "Think Startup Future Founder",
    "Build Fest 2025 IIT Bombay Hack2Skill",
    "Google FlutterFlow hackathon Top 40",
    "Tech Forge 2025 SMG Electric Scooters",
    "LPU Hi Flyers Dr Rashmi Mittal",
    "LPU Achievers Meet",
    "Spatial Commerce India",
    "WebAR Virtual Try-On Platform",
  ],
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About Us & Achievements | Reality Loops",
    description:
      "National startup milestones from IIT Delhi, IIT Bombay, Tech Forge 2025, and Lovely Professional University powering India's browser-native Spatial Commerce & WebAR platform.",
    url: "https://www.realityloops.in/about",
    siteName: "Reality Loops",
    type: "website",
    images: [
      {
        url: "/achievements/sbi-youth-ideathon-2025.jpg",
        width: 752,
        height: 750,
        alt: "Team Reality Loops — Top 15 India at SBI Youth Ideathon 2025, IIT Delhi",
      },
      {
        url: "/achievements/build-fest-2025.jpg",
        width: 1024,
        height: 954,
        alt: "Reality Loops presenting at Build Fest 2025, IIT Bombay",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "About Us & Achievements | Reality Loops",
    description:
      "Top 15 India (SBI Youth Ideathon '25 IIT Delhi), Top 40 Nationwide (Build Fest '25 IIT Bombay), 1st Runner-Up (Tech Forge '25, ₹7.5L seed offer), and LPU Hi Flyers honours.",
    images: ["/achievements/sbi-youth-ideathon-2025.jpg"],
  },
};

function buildStructuredData() {
  return JSON.stringify({
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://www.realityloops.in/#organization",
        name: "Reality Loops",
        url: "https://www.realityloops.in",
        email: "connect@realityloops.in",
        telephone: "+91-76025-48747",
        logo: "https://www.realityloops.in/rl-logo-full.svg",
        description:
          "Browser-native Spatial Commerce, Real-Time Virtual Try-On (VTO), Furniture AR, 3D Dining Menus, and AI 3D Forge platform built in India.",
        award: [
          "Top 15 in India — SBI Youth Ideathon 2025 (IIT Delhi, Think Startup): Gold Medal, ₹20,000 Prize & 'Future Founder' Title",
          "Top 40 Nationwide — Build Fest 2025 (IIT Bombay, Hack2Skill & Google FlutterFlow) from 1,000+ startups",
          "1st Runner-Up — Tech Forge 2025 (13+ universities) with Trophy & ₹7.5L Seed Funding Offer from SMG Electric Scooters Ltd",
          "LPU Hi Flyers 2025-26 Tech Innovation Honour by LPU Pro Chancellor Dr. (Col.) Rashmi Mittal",
          "LPU Achievers Meet Semester Honour with LPU Pro Chancellor Dr. (Col.) Rashmi Mittal",
        ],
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://www.realityloops.in/about#breadcrumb",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: "https://www.realityloops.in/",
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "About Us & Achievements",
            item: "https://www.realityloops.in/about",
          },
        ],
      },
      {
        "@type": "AboutPage",
        "@id": "https://www.realityloops.in/about#webpage",
        url: "https://www.realityloops.in/about",
        name: "About Us & Achievements | Reality Loops",
        isPartOf: { "@id": "https://www.realityloops.in/#organization" },
        breadcrumb: { "@id": "https://www.realityloops.in/about#breadcrumb" },
        mainEntity: { "@id": "https://www.realityloops.in/#organization" },
      },
      {
        "@type": "ItemList",
        name: "Reality Loops Awards & Milestones",
        numberOfItems: ACHIEVEMENTS.length,
        itemListElement: ACHIEVEMENTS.map((item, idx) => ({
          "@type": "ListItem",
          position: idx + 1,
          name: item.title,
          description: item.description,
          image: `https://www.realityloops.in${item.image}`,
        })),
      },
    ],
  }).replace(/</g, "\\u003c");
}

export default function AboutPage() {
  const jsonLd = buildStructuredData();

  return (
    <div className="min-h-screen bg-white text-[#111317] font-sans antialiased">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd }}
      />

      <LuxuryHeader />

      <main>
        {/* Editorial Hero & Breadcrumb */}
        <section className="bg-white pt-[40px] pb-[56px] md:pt-[64px] md:pb-[76px] px-[24px] md:px-[48px]">
          <div className="max-w-7xl mx-auto">
            <nav aria-label="Breadcrumb" className="mb-[24px]">
              <ol className="flex items-center gap-[8px] font-mono text-[10px] uppercase tracking-[0.18em] text-[#111317]/50">
                <li>
                  <Link href="/" className="hover:text-[#111317] transition-colors">
                    Home
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li aria-current="page" className="text-[#111317]">
                  About Us
                </li>
              </ol>
            </nav>

            <span className="block font-mono text-[10px] md:text-[11px] uppercase tracking-[0.22em] text-[#111317]/55 mb-[16px]">
              About Reality Loops · Born at Lovely Professional University
            </span>

            <h1 className="font-sans text-[30px] sm:text-[42px] md:text-[54px] font-medium tracking-[-0.025em] leading-[1.06] text-[#111317] max-w-4xl mb-[22px]">
              Building India&apos;s Browser-Native Spatial Commerce &amp; 3D AI Platform.
            </h1>

            <p className="font-sans text-[15px] md:text-[17px] text-[#111317]/70 leading-[1.65] max-w-3xl mb-[44px]">
              Reality Loops empowers fashion houses, eyewear labels, furniture ateliers, and
              hospitality brands to deliver instant WebAR try-on, room-scale product placement, 3D
              dining menus, and single-photo 3D generation directly in mobile and desktop browsers—with
              zero app downloads.
            </p>

            {/* Recognition Summary Strip */}
            <div className="grid grid-cols-2 lg:grid-cols-4 border-y border-black/10">
              {KEY_MILESTONES.map((item, idx) => (
                <div
                  key={item.metric}
                  className={`py-[24px] md:py-[28px] ${
                    idx % 2 === 1 ? "pl-[20px] lg:pl-[28px]" : "pr-[16px]"
                  } ${
                    idx < 2 ? "border-b lg:border-b-0 border-black/10" : ""
                  } ${
                    idx > 0 ? "lg:border-l lg:border-black/10 lg:px-[28px]" : "lg:pr-[28px]"
                  }`}
                >
                  <p className="font-sans text-[20px] sm:text-[24px] md:text-[26px] font-medium tracking-[-0.02em] text-[#111317]">
                    {item.metric}
                  </p>
                  <p className="mt-[6px] font-mono text-[10px] md:text-[11px] uppercase tracking-[0.14em] text-[#111317]/55">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* High-Contrast Mission Strip */}
        <section className="bg-[#0b0c0e] text-white py-[56px] md:py-[72px] px-[24px] md:px-[48px]">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-[32px] lg:gap-[48px] items-start">
            <div className="lg:col-span-5">
              <span className="inline-flex items-center gap-[8px] font-mono text-[10px] md:text-[11px] uppercase tracking-[0.22em] text-white/55 mb-[12px]">
                <Award className="w-[14px] h-[14px]" aria-hidden="true" />
                National &amp; Academic Recognition
              </span>
              <h2 className="font-sans text-[24px] sm:text-[30px] md:text-[34px] font-medium tracking-[-0.015em] leading-[1.15]">
                From IIT Delhi &amp; IIT Bombay stages to real-world retail deployment.
              </h2>
            </div>

            <div className="lg:col-span-7 space-y-[16px] font-sans text-[14px] md:text-[15px] leading-[1.7] text-white/70">
              <p>
                What began as student-led applied research in computer vision, WebXR, and
                image-to-3D reconstruction quickly earned national validation across India&apos;s
                leading startup competitions—including IIT Delhi, IIT Bombay, inter-university
                innovation challenges, and leadership honours at Lovely Professional University.
              </p>
              <p>
                Today, Reality Loops combines real-time landmark tracking (eyewear, apparel,
                jewellery, wristwear), GLB/USDZ generative AI pipelines, and cloud-backed commerce
                tooling into one unified storefront ecosystem.
              </p>
            </div>
          </div>
        </section>

        {/* Structured Achievements Gallery */}
        <section
          id="achievements"
          aria-labelledby="achievements-heading"
          className="bg-white py-[64px] md:py-[96px] px-[24px] md:px-[48px] scroll-mt-[88px]"
        >
          <div className="max-w-7xl mx-auto">
            <div className="max-w-2xl mb-[48px] md:mb-[68px]">
              <span className="block font-mono text-[10px] md:text-[11px] uppercase tracking-[0.22em] text-[#111317]/50 mb-[12px]">
                Milestones &amp; Honours
              </span>
              <h2
                id="achievements-heading"
                className="font-sans text-[26px] sm:text-[34px] md:text-[40px] font-medium tracking-[-0.02em] leading-[1.12] text-[#111317]"
              >
                Verified Awards, Startup Finishes &amp; University Honours.
              </h2>
            </div>

            <div className="space-y-[64px] md:space-y-[96px]">
              {ACHIEVEMENTS.map((item, idx) => {
                const isHeroLcp = idx === 0;

                const mediaColumn = (
                  <div className={item.mediaFirstDesktop ? "lg:col-span-6 lg:order-1" : "lg:col-span-6 lg:order-2"}>
                    <figure className="max-w-[540px] mx-auto lg:max-w-none">
                      <div className="w-full bg-[#f4f4f2] border border-black/10 p-[8px] sm:p-[10px]">
                        <img
                          src={item.image}
                          alt={item.alt}
                          width={item.width}
                          height={item.height}
                          fetchPriority={isHeroLcp ? "high" : undefined}
                          loading={isHeroLcp ? undefined : "lazy"}
                          className="w-full h-auto block"
                        />
                      </div>
                      <figcaption className="mt-[10px] font-mono text-[10px] md:text-[11px] tracking-[0.04em] text-[#111317]/55">
                        {item.caption}
                      </figcaption>
                    </figure>
                  </div>
                );

                const detailsColumn = (
                  <div className={item.mediaFirstDesktop ? "lg:col-span-6 lg:order-2" : "lg:col-span-6 lg:order-1"}>
                    <div className="flex flex-wrap items-center gap-[10px] mb-[14px]">
                      <span className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-[#111317]">
                        {item.index}
                      </span>
                      <span aria-hidden="true" className="text-[#111317]/25">
                        /
                      </span>
                      <span className="font-mono text-[10px] md:text-[11px] uppercase tracking-[0.18em] text-[#111317]/55">
                        {item.eyebrow}
                      </span>
                    </div>

                    <h3 className="font-sans text-[22px] sm:text-[26px] md:text-[30px] font-medium tracking-[-0.015em] leading-[1.2] text-[#111317] mb-[10px]">
                      {item.title}
                    </h3>

                    <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#111317]/55 mb-[18px]">
                      {item.organizer} · {item.year}
                    </p>

                    <p className="font-sans text-[14px] md:text-[15px] leading-[1.7] text-[#111317]/70 mb-[24px]">
                      {item.description}
                    </p>

                    <ul aria-label={`${item.title} highlights`} className="flex flex-wrap gap-[8px]">
                      {item.highlights.map((tag) => (
                        <li
                          key={tag}
                          className="font-mono text-[10px] md:text-[11px] uppercase tracking-[0.12em] px-[12px] py-[6px] border border-black/15 text-[#111317]/80 bg-[#f9f9f8]"
                        >
                          {tag}
                        </li>
                      ))}
                    </ul>
                  </div>
                );

                return (
                  <article
                    key={item.index}
                    className="grid grid-cols-1 lg:grid-cols-12 gap-[28px] lg:gap-[48px] items-center pt-[40px] md:pt-[56px] border-t border-black/10 first:pt-0 first:border-t-0"
                  >
                    {mediaColumn}
                    {detailsColumn}
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Bottom Exploration & Partner CTA */}
        <section className="bg-[#f6f6f4] border-t border-black/10 py-[56px] md:py-[72px] px-[24px] md:px-[48px]">
          <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-start lg:items-center justify-between gap-[28px]">
            <div className="max-w-xl">
              <span className="block font-mono text-[10px] md:text-[11px] uppercase tracking-[0.22em] text-[#111317]/50 mb-[10px]">
                Explore Reality Loops Live
              </span>
              <h2 className="font-sans text-[24px] md:text-[30px] font-medium tracking-[-0.015em] text-[#111317] mb-[10px]">
                Experience the technology behind our awards.
              </h2>
              <p className="font-sans text-[14px] md:text-[15px] text-[#111317]/65 leading-relaxed">
                Test live camera Virtual Try-On, turn product photos into GLB assets inside AI 3D
                Forge, or reach out directly for enterprise pilots.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-[12px]">
              <Link
                href="/tryon"
                className="inline-flex items-center gap-[8px] bg-[#111317] text-white hover:bg-black font-sans text-[11px] font-medium uppercase tracking-[0.16em] px-[22px] py-[13px] transition-colors"
              >
                <span>Launch Virtual Try-On</span>
                <ArrowUpRight className="w-[14px] h-[14px]" aria-hidden="true" />
              </Link>
              <Link
                href="/forge"
                className="inline-flex items-center gap-[8px] bg-white text-[#111317] border border-black/20 hover:border-black font-sans text-[11px] font-medium uppercase tracking-[0.16em] px-[22px] py-[13px] transition-colors"
              >
                <span>Open AI 3D Forge</span>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <LuxuryFooter />
    </div>
  );
}
