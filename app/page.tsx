const navItems = [
  { label: 'Home', href: '#top' },
  { label: 'Schedule', href: '#schedule' },
  { label: 'Fans', href: '#fans' },
  { label: 'Drivers', href: '#drivers' },
  { label: 'Sponsors', href: '#sponsors' },
  { label: 'Contact', href: '#contact' },
];

const upcomingEvents = [
  {
    date: 'Saturday, April 11',
    badge: 'Next Race Night',
    title: 'Saturday Night Thunder',
    classes: 'Late Models • Modifieds • Stock • Hornets',
    details: ['Grandstands open 5:00 PM', 'Hot laps 7:00 PM', 'Racing starts 7:30 PM'],
  },
  {
    date: 'Saturday, April 25',
    badge: 'Family Night',
    title: 'Family Night at Mudlick',
    classes: 'Kids Activities • Fan Photos • Full Race Card',
    details: ['First-time fan friendly', 'Clear ticket pricing', 'Built for repeat attendance'],
  },
  {
    date: 'Saturday, May 9',
    badge: 'Special Event',
    title: 'House of Power Showdown',
    classes: 'Featured divisions • Bigger energy • Bigger turnout potential',
    details: ['Prime sponsor opportunity', 'High-visibility event page', 'Great night for email + SMS reminders'],
  },
];

const fanHighlights = [
  'Clear next-event information above the fold',
  'Simple pricing and event-night planning',
  'Race alerts for weather, changes, and big nights',
  'Better first-time visitor confidence',
];

const driverHighlights = [
  'Rules, classes, and updates in one place',
  'Cleaner event visibility and track communication',
  'Fast access to race-day info on mobile',
  'Less confusion and fewer repetitive questions',
];

const sponsorCards = [
  {
    title: 'Title & Event Sponsors',
    text: 'Give local businesses real visibility with featured placement, event-night branding, and sponsor pages that actually look legitimate.',
  },
  {
    title: 'Local Business Partners',
    text: 'Create a clean sponsor wall with logos, links, and inquiry forms so sponsorship becomes easier to sell and easier to renew.',
  },
  {
    title: 'Community Promotions',
    text: 'Highlight special nights, family events, and local partnerships to turn the track into a stronger community destination.',
  },
];

const faqs = [
  {
    q: 'What time do gates open?',
    a: 'Use one clear event block to show grandstand gates, pit gates, hot laps, and feature start times without making fans hunt for them.',
  },
  {
    q: 'How much are tickets?',
    a: 'Show adult, kids, and pit pricing in one place so first-time visitors can decide fast instead of bouncing.',
  },
  {
    q: 'Where is the track located?',
    a: '15322 Kentucky Highway 344, Wallingford, KY 41093 with direct map access, parking notes, and quick route guidance from nearby towns.',
  },
  {
    q: 'How do I know if weather changes the schedule?',
    a: 'Capture phone numbers and emails so fans can get automatic race alerts instead of relying on scattered social posts.',
  },
];

const proof = [
  'Clear next-event focus instead of an outdated generic homepage',
  'Mobile-first structure built around race-night action',
  'Built-in capture for race alerts, rainout notices, and sponsor inquiries',
  'Room for reviews, crowd photos, and sponsor logos to build trust fast',
];

function SectionEyebrow({ children }: { children: React.ReactNode }) {
  return <p className="text-sm uppercase tracking-[0.2em] text-red-300">{children}</p>;
}

export default function MudlickRacewayDemo() {
  return (
    <div id="top" className="min-h-screen bg-neutral-950 text-white">
      <header className="sticky top-0 z-50 border-b border-white/10 bg-neutral-950/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 md:px-10 lg:px-12">
          <div>
            <p className="text-xs uppercase tracking-[0.24em] text-red-300">Mudlick Valley Raceway</p>
            <p className="mt-1 text-sm text-white/60">Demo concept built to drive attendance</p>
          </div>
          <nav className="hidden items-center gap-6 text-sm text-white/70 lg:flex">
            {navItems.map((item) => (
              <a key={item.label} href={item.href} className="transition hover:text-white">
                {item.label}
              </a>
            ))}
          </nav>
          <a
            href="#contact"
            className="rounded-2xl bg-red-600 px-5 py-3 text-sm font-semibold transition hover:bg-red-500"
          >
            Request Demo Review
          </a>
        </div>
      </header>

      <section className="relative overflow-hidden border-b border-white/10 bg-[radial-gradient(circle_at_top,_rgba(239,68,68,0.22),_transparent_35%),linear-gradient(to_bottom,_#111111,_#050505)]">
        <div className="mx-auto max-w-7xl px-6 py-20 md:px-10 lg:px-12 lg:py-24">
          <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
            <div>
              <div className="mb-4 inline-flex rounded-full border border-red-500/30 bg-red-500/10 px-4 py-1 text-sm font-medium text-red-200">
                Website Demo for Mudlick Valley Raceway
              </div>
              <h1 className="max-w-4xl text-4xl font-black tracking-tight sm:text-5xl lg:text-6xl">
                A raceway homepage should make people want to come tonight.
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-white/75">
                This concept is built to do what the current site does not: show the next event fast, make race-night details obvious, and capture visitors before they disappear.
              </p>
              <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                <a
                  href="#schedule"
                  className="rounded-2xl bg-red-600 px-6 py-4 text-base font-semibold shadow-2xl shadow-red-900/30 transition hover:bg-red-500"
                >
                  See Next Race Night
                </a>
                <a
                  href="#contact"
                  className="rounded-2xl border border-white/15 bg-white/5 px-6 py-4 text-base font-semibold text-white/90 transition hover:bg-white/10"
                >
                  Get Race Alerts
                </a>
              </div>
              <div className="mt-8 grid max-w-2xl grid-cols-1 gap-4 text-sm text-white/70 sm:grid-cols-3">
                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <div className="text-2xl font-bold text-white">1</div>
                  Clear next step
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <div className="text-2xl font-bold text-white">2</div>
                  Event-first structure
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <div className="text-2xl font-bold text-white">3</div>
                  Fan capture built in
                </div>
              </div>
            </div>

            <div className="rounded-[2rem] border border-white/10 bg-white/5 p-5 shadow-2xl backdrop-blur">
              <div className="rounded-[1.5rem] border border-red-500/20 bg-neutral-900 p-6">
                <div className="mb-4 flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm uppercase tracking-[0.2em] text-red-300">Next Event</p>
                    <h2 className="mt-2 text-2xl font-bold">Saturday Night Thunder</h2>
                  </div>
                  <div className="rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-right">
                    <div className="text-xs text-white/50">Race Day</div>
                    <div className="text-lg font-bold">Apr 11</div>
                  </div>
                </div>
                <div className="space-y-4 text-sm text-white/75">
                  <div className="rounded-2xl bg-white/5 p-4">
                    Grandstands open: 5:00 PM<br />
                    Hot laps: 7:00 PM<br />
                    Racing starts: 7:30 PM
                  </div>
                  <div className="rounded-2xl bg-white/5 p-4">
                    Adult tickets: $15<br />
                    Kids 10 and under: Free<br />
                    Pit passes: $35
                  </div>
                  <div className="rounded-2xl bg-white/5 p-4">
                    Classes: Late Models, Modifieds, Stock, Hornets
                  </div>
                </div>
                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  <a
                    href="#contact"
                    className="rounded-2xl bg-white px-5 py-4 text-center font-semibold text-neutral-950 transition hover:opacity-90"
                  >
                    Plan Your Night
                  </a>
                  <a
                    href="#drivers"
                    className="rounded-2xl border border-white/15 bg-white/5 px-5 py-4 text-center font-semibold transition hover:bg-white/10"
                  >
                    Driver Info
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-white/10 bg-white/5">
        <div className="mx-auto grid max-w-7xl gap-6 px-6 py-8 text-sm text-white/70 md:grid-cols-3 md:px-10 lg:px-12">
          <div className="rounded-2xl border border-white/10 bg-neutral-950/60 p-5">
            <div className="text-xs uppercase tracking-[0.2em] text-red-300">Address</div>
            <div className="mt-2 text-base font-semibold text-white">15322 Kentucky Highway 344, Wallingford, KY</div>
          </div>
          <div className="rounded-2xl border border-white/10 bg-neutral-950/60 p-5">
            <div className="text-xs uppercase tracking-[0.2em] text-red-300">Phone</div>
            <div className="mt-2 text-base font-semibold text-white">(606) 748-8648</div>
          </div>
          <div className="rounded-2xl border border-white/10 bg-neutral-950/60 p-5">
            <div className="text-xs uppercase tracking-[0.2em] text-red-300">What this demo fixes</div>
            <div className="mt-2 text-base font-semibold text-white">Outdated info, weak conversion flow, and no audience capture</div>
          </div>
        </div>
      </section>

      <section id="schedule" className="mx-auto max-w-7xl px-6 py-16 md:px-10 lg:px-12">
        <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <SectionEyebrow>Upcoming Events</SectionEyebrow>
            <h2 className="mt-2 text-3xl font-bold">Make the next three nights impossible to miss.</h2>
          </div>
          <p className="max-w-xl text-sm text-white/60">
            Most local venue sites bury the real offer. A stronger version puts schedule, classes, and planning details where buyers can act immediately.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {upcomingEvents.map((event) => (
            <div key={event.title} className="rounded-[1.75rem] border border-white/10 bg-white/5 p-6 shadow-xl">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-red-300">{event.badge}</p>
              <h3 className="mt-3 text-2xl font-bold">{event.title}</h3>
              <p className="mt-2 text-sm font-medium text-white/60">{event.date}</p>
              <p className="mt-4 text-white/70">{event.classes}</p>
              <ul className="mt-5 space-y-2 text-sm text-white/65">
                {event.details.map((detail) => (
                  <li key={detail} className="flex items-start gap-3">
                    <span className="mt-1 inline-block h-2.5 w-2.5 rounded-full bg-red-400" />
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
              <a
                href="#contact"
                className="mt-6 inline-flex rounded-2xl border border-white/15 bg-white/5 px-5 py-3 font-semibold transition hover:bg-white/10"
              >
                Get Event Updates
              </a>
            </div>
          ))}
        </div>
      </section>

      <section id="fans" className="border-y border-white/10 bg-white/5">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 md:px-10 lg:grid-cols-[0.95fr_1.05fr] lg:px-12">
          <div>
            <SectionEyebrow>Built for Fans</SectionEyebrow>
            <h2 className="mt-2 text-3xl font-bold">Give first-time visitors fewer reasons to hesitate.</h2>
            <p className="mt-5 text-white/70">
              The current site makes people work too hard. This version answers the practical questions faster so more visitors actually become attendees.
            </p>
            <ul className="mt-6 space-y-3 text-white/80">
              {fanHighlights.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-1 inline-block h-2.5 w-2.5 rounded-full bg-red-400" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            <div className="rounded-[1.75rem] border border-white/10 bg-neutral-900 p-6">
              <p className="text-sm uppercase tracking-[0.18em] text-white/50">Ticketing</p>
              <h3 className="mt-3 text-2xl font-bold">Make race-night planning fast</h3>
              <p className="mt-3 text-white/70">
                Put ticket pricing, start times, and family-friendly details where mobile visitors can actually use them.
              </p>
            </div>
            <div className="rounded-[1.75rem] border border-white/10 bg-neutral-900 p-6">
              <p className="text-sm uppercase tracking-[0.18em] text-white/50">Race Alerts</p>
              <h3 className="mt-3 text-2xl font-bold">Build an owned audience</h3>
              <p className="mt-3 text-white/70">
                Add SMS and email capture for race reminders, rainouts, and special events.
              </p>
            </div>
            <div className="rounded-[1.75rem] border border-white/10 bg-neutral-900 p-6">
              <p className="text-sm uppercase tracking-[0.18em] text-white/50">Trust</p>
              <h3 className="mt-3 text-2xl font-bold">Show why people should come</h3>
              <p className="mt-3 text-white/70">
                Use reviews, crowd photos, and current-season proof instead of outdated homepage clutter.
              </p>
            </div>
            <div className="rounded-[1.75rem] border border-white/10 bg-neutral-900 p-6">
              <p className="text-sm uppercase tracking-[0.18em] text-white/50">Mobile</p>
              <h3 className="mt-3 text-2xl font-bold">Stop wasting phone traffic</h3>
              <p className="mt-3 text-white/70">
                Most visitors are likely coming from social. The mobile page has to tell them what to do right now.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="drivers" className="mx-auto max-w-7xl px-6 py-16 md:px-10 lg:px-12">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <SectionEyebrow>Built for Drivers</SectionEyebrow>
            <h2 className="mt-2 text-3xl font-bold">Put driver information in one cleaner flow.</h2>
            <p className="mt-5 text-white/70">
              Drivers should not have to dig through a clunky structure for race-day details, classes, and rules. A cleaner flow reduces friction and repetitive questions.
            </p>
            <ul className="mt-6 space-y-3 text-white/80">
              {driverHighlights.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-1 inline-block h-2.5 w-2.5 rounded-full bg-red-400" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-[2rem] border border-white/10 bg-white/5 p-6 md:p-8">
            <div className="grid gap-5 md:grid-cols-2">
              <div className="rounded-[1.5rem] border border-white/10 bg-neutral-900 p-5">
                <div className="text-sm uppercase tracking-[0.18em] text-red-300">Classes</div>
                <div className="mt-3 text-xl font-bold">Featured Divisions</div>
                <p className="mt-3 text-white/70">Show classes clearly and tie each event to the divisions running that night.</p>
              </div>
              <div className="rounded-[1.5rem] border border-white/10 bg-neutral-900 p-5">
                <div className="text-sm uppercase tracking-[0.18em] text-red-300">Rules</div>
                <div className="mt-3 text-xl font-bold">Quick Access PDFs</div>
                <p className="mt-3 text-white/70">Keep rules easy to find and mobile-friendly so drivers are not hunting for them.</p>
              </div>
              <div className="rounded-[1.5rem] border border-white/10 bg-neutral-900 p-5">
                <div className="text-sm uppercase tracking-[0.18em] text-red-300">Updates</div>
                <div className="mt-3 text-xl font-bold">Race-Day Notices</div>
                <p className="mt-3 text-white/70">Handle changes faster with stronger on-site visibility and optional text updates.</p>
              </div>
              <div className="rounded-[1.5rem] border border-white/10 bg-neutral-900 p-5">
                <div className="text-sm uppercase tracking-[0.18em] text-red-300">Questions</div>
                <div className="mt-3 text-xl font-bold">Cleaner Contact Path</div>
                <p className="mt-3 text-white/70">Make it obvious where drivers should go for track questions and race-night info.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="sponsors" className="border-y border-white/10 bg-white/5">
        <div className="mx-auto max-w-7xl px-6 py-16 md:px-10 lg:px-12">
          <div className="max-w-3xl">
            <SectionEyebrow>Built for Sponsors</SectionEyebrow>
            <h2 className="mt-2 text-3xl font-bold">Make sponsorship look like a serious opportunity.</h2>
            <p className="mt-5 text-white/70">
              Right now the site does not sell sponsor value. A stronger version gives local businesses a reason to inquire instead of leaving that money on the table.
            </p>
          </div>
          <div className="mt-8 grid gap-6 lg:grid-cols-3">
            {sponsorCards.map((card) => (
              <div key={card.title} className="rounded-[1.75rem] border border-white/10 bg-neutral-900 p-6">
                <h3 className="text-2xl font-bold">{card.title}</h3>
                <p className="mt-4 text-white/70">{card.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16 md:px-10 lg:px-12">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <SectionEyebrow>Why this demo matters</SectionEyebrow>
            <h2 className="mt-2 text-3xl font-bold">This is not a prettier site. It is a better conversion machine.</h2>
            <p className="mt-5 text-white/70">
              The point is simple: a raceway should not depend on outdated pages and scattered social posts to fill seats. The site should sell attendance, capture fans, and support repeat turnout.
            </p>
            <ul className="mt-6 space-y-3 text-white/80">
              {proof.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-1 inline-block h-2.5 w-2.5 rounded-full bg-red-400" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="space-y-4">
            {faqs.map((item) => (
              <div key={item.q} className="rounded-[1.5rem] border border-white/10 bg-white/5 p-6">
                <h3 className="text-lg font-semibold">{item.q}</h3>
                <p className="mt-2 text-white/70">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="border-t border-white/10 bg-gradient-to-b from-red-950/20 to-transparent">
        <div className="mx-auto max-w-7xl px-6 py-16 md:px-10 lg:px-12">
          <div className="grid gap-8 rounded-[2rem] border border-red-500/20 bg-white/5 p-8 md:p-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
            <div>
              <SectionEyebrow>Demo closing section</SectionEyebrow>
              <h2 className="mt-2 text-3xl font-bold">A raceway site should make attendance easier, not harder.</h2>
              <p className="mt-4 max-w-2xl text-white/70">
                This concept shows what Mudlick could look like with a cleaner homepage, better event visibility, stronger fan capture, and a more serious sponsor and driver experience.
              </p>
              <div className="mt-8 space-y-4 text-sm text-white/70">
                <div>
                  <div className="text-xs uppercase tracking-[0.2em] text-red-300">Phone</div>
                  <div className="mt-1 text-base font-semibold text-white">(606) 748-8648</div>
                </div>
                <div>
                  <div className="text-xs uppercase tracking-[0.2em] text-red-300">Address</div>
                  <div className="mt-1 text-base font-semibold text-white">15322 Kentucky Highway 344, Wallingford, KY 41093</div>
                </div>
                <div>
                  <div className="text-xs uppercase tracking-[0.2em] text-red-300">Use case</div>
                  <div className="mt-1 text-base font-semibold text-white">A sharper website pitch focused on turnout, trust, and repeat attendance</div>
                </div>
              </div>
            </div>

            <div className="rounded-[1.5rem] border border-white/10 bg-neutral-950/70 p-6">
              <h3 className="text-2xl font-bold">Request a full demo walkthrough</h3>
              <p className="mt-3 text-white/65">
                This form is placeholder-only for demo purposes. On a live build, it would push inquiries into a CRM and trigger instant follow-up.
              </p>
              <form className="mt-6 grid gap-4">
                <input
                  type="text"
                  placeholder="Name"
                  className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-white/35 outline-none transition focus:border-red-400"
                />
                <input
                  type="text"
                  placeholder="Phone or email"
                  className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-white/35 outline-none transition focus:border-red-400"
                />
                <select className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none transition focus:border-red-400">
                  <option className="bg-neutral-900">I want race updates</option>
                  <option className="bg-neutral-900">I want sponsor info</option>
                  <option className="bg-neutral-900">I have a driver question</option>
                  <option className="bg-neutral-900">I want to talk about the website</option>
                </select>
                <textarea
                  rows={5}
                  placeholder="Message"
                  className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-white/35 outline-none transition focus:border-red-400"
                />
                <button
                  type="button"
                  className="rounded-2xl bg-red-600 px-6 py-4 font-semibold transition hover:bg-red-500"
                >
                  Send Demo Inquiry
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 bg-neutral-950">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-8 text-sm text-white/50 md:flex-row md:items-center md:justify-between md:px-10 lg:px-12">
          <div>Demo concept for Mudlick Valley Raceway</div>
          <div className="flex flex-wrap gap-4">
            {navItems.map((item) => (
              <a key={item.label} href={item.href} className="transition hover:text-white">
                {item.label}
              </a>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
