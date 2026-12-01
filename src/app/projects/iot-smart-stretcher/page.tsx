import Link from "next/link";
import Image from "next/image";

const technologies = [
  "NodeMCU ESP8266",
  "GPS Module",
  "IR Sensor",
  "IoT",
  "LCD Display",
  "Mobile Dashboard",
];

const features = [
  {
    number: "01",
    title: "Location Monitoring",
    description:
      "GPS-based location tracking designed to help identify the stretcher's location within the hospital environment.",
  },
  {
    number: "02",
    title: "Occupancy Detection",
    description:
      "An IR sensor-based mechanism used to detect whether the stretcher is occupied or available.",
  },
  {
    number: "03",
    title: "Wireless Connectivity",
    description:
      "NodeMCU ESP8266 provides Wi-Fi connectivity for transmitting monitoring information.",
  },
  {
    number: "04",
    title: "Status Dashboard",
    description:
      "A mobile dashboard concept for viewing stretcher location and availability information.",
  },
  {
    number: "05",
    title: "Hospital Display",
    description:
      "An LCD display provides a local view of relevant stretcher status information.",
  },
];

export default function SmartStretcherPage() {
  return (
    <main className="min-h-screen bg-[#090909] text-[#f3f0eb]">
      <div className="border-b border-white/10 px-6 py-5 lg:px-14">
        <div className="mx-auto flex max-w-[1280px] items-center justify-between">
          <Link href="/" className="text-xl font-black tracking-tight">
            <span className="text-[#ed3038]">SY.</span>
            <span className="ml-2 text-[10px] tracking-[0.2em]">
              SUSHANT YADAV
            </span>
          </Link>
          <Link
            href="/projects"
            className="text-xs font-semibold tracking-widest text-[#aaa6a1] transition hover:text-[#ed3038]"
          >
            ← ALL PROJECTS
          </Link>
        </div>
      </div>

      <section className="mx-auto max-w-[1280px] px-6 pb-20 pt-20 lg:px-14 lg:pt-28">
        <p className="mb-7 text-[10px] font-bold tracking-[0.25em] text-[#ed3038]">
          PROJECT 01 · HEALTHCARE TECHNOLOGY · IoT
        </p>

        <h1 className="max-w-5xl text-5xl font-black leading-[1.02] tracking-[-0.055em] sm:text-7xl lg:text-[92px]">
          Smart
          <br />
          <span className="text-[#ed3038]">Stretcher.</span>
        </h1>

        <div className="mt-10 grid gap-8 border-t border-white/15 pt-8 md:grid-cols-[1.2fr_0.8fr] md:gap-16">
          <p className="max-w-2xl text-base leading-8 text-[#b7b3ae]">
            An IoT-based emergency patient monitoring and safe transportation
            prototype designed to help hospitals monitor stretcher location
            and occupancy, supporting better visibility of stretcher
            availability during emergency response.
          </p>

          <div className="border-l-2 border-[#ed3038] pl-6">
            <p className="mb-3 text-[10px] font-bold tracking-[0.2em] text-[#ed3038]">
              RECOGNITION
            </p>
            <p className="text-xl font-bold leading-8">
              National Showcase Winner
            </p>
            <p className="mt-2 text-sm leading-6 text-[#99958f]">
              Make Tomorrow: Innovation for Generations · 2018
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1280px] px-6 pb-20 lg:px-14">
        <div className="grid gap-4 md:grid-cols-2">
          <div className="flex min-h-[260px] flex-col justify-between border border-dashed border-white/20 bg-[#101010] p-8">
            <span className="text-[10px] font-bold tracking-[0.2em] text-[#ed3038]">
              PROTOTYPE PHOTOGRAPH
            </span>
            <div>
              <p className="text-2xl font-bold">Original project image</p>
              <p className="mt-2 text-sm text-[#77736e]">
                Original prototype photograph will be added here.
              </p>
            </div>
          </div>
          <div className="flex min-h-[260px] flex-col justify-between border border-dashed border-white/20 bg-[#101010] p-8">
            <span className="text-[10px] font-bold tracking-[0.2em] text-[#ed3038]">
              SYSTEM / WORKING IMAGE
            </span>
            <div>
              <p className="text-2xl font-bold">System demonstration</p>
              <p className="mt-2 text-sm text-[#77736e]">
                Original system or demonstration image will be added here.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1280px] px-6 py-16 lg:px-14">
        <div className="grid gap-12 md:grid-cols-[0.7fr_1.3fr]">
          <div>
            <p className="mb-4 text-[10px] font-bold tracking-[0.2em] text-[#ed3038]">
              01 / THE CHALLENGE
            </p>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Problem Statement
            </h2>
          </div>
          <div className="border-t border-white/15 pt-6">
            <p className="text-base leading-8 text-[#aaa6a1]">
              During hospital emergencies, staff need timely information about
              stretcher location and availability. Limited visibility can
              make it difficult to identify an available stretcher quickly.
              This project explores how connected sensors and location
              monitoring can support a more informed stretcher management
              process.
            </p>
          </div>
        </div>
      </section>

      <section className="border-y border-white/10 bg-[#101010]">
        <div className="mx-auto grid max-w-[1280px] gap-12 px-6 py-20 md:grid-cols-[0.7fr_1.3fr] lg:px-14">
          <div>
            <p className="mb-4 text-[10px] font-bold tracking-[0.2em] text-[#ed3038]">
              02 / THE APPROACH
            </p>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Proposed Solution
            </h2>
          </div>
          <div>
            <p className="text-base leading-8 text-[#aaa6a1]">
              The prototype combines GPS-based location information, an
              IR-based occupancy detection mechanism and a NodeMCU ESP8266
              Wi-Fi module. The system is designed to make relevant stretcher
              status information available through a mobile dashboard and a
              local LCD display.
            </p>
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {technologies.map((technology) => (
                <div
                  key={technology}
                  className="border border-white/10 px-5 py-4 text-sm font-semibold text-[#d4d0ca]"
                >
                  {technology}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1280px] px-6 py-20 lg:px-14">
        <p className="mb-4 text-[10px] font-bold tracking-[0.2em] text-[#ed3038]">
          03 / SYSTEM CAPABILITIES
        </p>
        <h2 className="mb-12 text-3xl font-bold tracking-tight sm:text-4xl">
          Key Features
        </h2>

        <div className="divide-y divide-white/10 border-y border-white/10">
          {features.map((feature) => (
            <div
              key={feature.number}
              className="grid gap-4 py-7 md:grid-cols-[90px_0.8fr_1.2fr] md:items-center"
            >
              <span className="text-sm font-bold text-[#ed3038]">
                {feature.number}
              </span>
              <h3 className="text-xl font-bold">{feature.title}</h3>
              <p className="text-sm leading-7 text-[#99958f]">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-t border-white/10 bg-[#101010]">
        <div className="mx-auto grid max-w-[1280px] gap-8 px-6 py-16 md:grid-cols-[1fr_1fr] lg:px-14">
          <div>
            <p className="mb-4 text-[10px] font-bold tracking-[0.2em] text-[#ed3038]">
              04 / RECOGNITION
            </p>
            <h2 className="text-3xl font-bold">National Showcase Winner</h2>
            <p className="mt-4 text-sm leading-7 text-[#aaa6a1]">
              The project was recognised at Make Tomorrow: Innovation for
              Generations in 2018. Original certificate and event photographs
              can be added to this section.
            </p>
          </div>
          <a
            href="/images/certificates/national-showcase-winner-2018.jpg"
            target="_blank"
            rel="noreferrer"
            className="block overflow-hidden border border-white/15 bg-[#090909] transition hover:border-[#ed3038]"
            aria-label="View original National Showcase Winner certificate"
          >
            <Image
              src="/images/certificates/national-showcase-winner-2018.jpg"
              alt="Sushant Yadav's National Showcase Winner certificate, Make Tomorrow for Innovation Generation, 2018"
              width={1280}
              height={888}
              className="h-auto w-full object-contain"
            />
            <p className="px-4 py-3 text-center text-[10px] font-bold tracking-widest text-[#ed3038]">
              VIEW ORIGINAL CERTIFICATE ↗
            </p>
          </a>
        </div>
      </section>

      <footer className="mx-auto flex max-w-[1280px] flex-col justify-between gap-5 px-6 py-8 text-xs text-[#77736e] sm:flex-row lg:px-14">
        <span>© 2026 SUSHANT YADAV. BUILT WITH PURPOSE.</span>
        <Link
          href="/projects"
          className="font-bold tracking-widest transition hover:text-[#ed3038]"
        >
          BACK TO PROJECTS ↗
        </Link>
      </footer>
    </main>
  );
}
