import { useState } from "react";
import {
  MapPin,
  Phone,
  Clock,
  Instagram,
  Star,
  Award,
  UtensilsCrossed,
  Sparkles,
  ChevronRight,
  Leaf,
  Drumstick,
} from "lucide-react";

// import heroImg from "@/assets/chin-chin-chu.jpg";
// import heroImg from "@/assets/img-2.jpg";
import heroImg from "@/assets/bg-3.avif";
import sushi from "@/assets/dish-sushi1.jpg";
import dimsum from "@/assets/dish-dimsum1.jpg";
import prawn from "@/assets/dish-prawn.jpg";
import curry from "@/assets/dish-curry1.jpg";
import noodles from "@/assets/dish-noodles.jpg";
import dessert from "@/assets/dish-dessert1.jpg";
import galleryPanda from "@/assets/insta.jpg";
import gallerySeating from "@/assets/gal.jpg";
import galleryCocktails from "@/assets/dessert.jpg";

const dishes = [
  { name: "Signature Sushi Platter", desc: "Chef's selection of nigiri & maki rolls.", img: sushi, type: "non-veg", tag: "Bestseller" },
  { name: "Crispy Prawn Cheung Fun", desc: "Silky rice rolls, crunchy prawn, sweet soy.", img: prawn, type: "non-veg", tag: "Signature" },
  { name: "Dim Sum Basket", desc: "Steamed crystal dumplings, eight ways.", img: dimsum, type: "veg", tag: "Must Try" },
  { name: "Balinese Curry", desc: "Coconut, lemongrass, kaffir lime — comfort in a bowl.", img: curry, type: "veg" },
  { name: "Burmese Khao Suey", desc: "Coconut noodle bowl with crispy toppings.", img: noodles, type: "veg" },
  { name: "Japanese Cotton Cheesecake", desc: "Cloud-soft, mango compote, powdered sugar.", img: dessert, type: "veg", tag: "Sweet" },
];

const offers = [
  { title: "Lazy Lunches", desc: "Unlimited Sushi, Dim Sum & Sangria. Every weekday.", price: "₹1,495", accent: "bg-brand-red text-white" },
  { title: "5-Course Set Lunch", desc: "A curated journey through pan-Asia.", price: "₹999", accent: "bg-brand-yellow text-brand-ink" },
  { title: "Sunday Brunch", desc: "Alcoholic & non-alcoholic. Live counters & DJ.", price: "₹1,999", accent: "bg-brand-blue text-white" },
];

export default function App() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Nav />
      <Hero />
      <Marquee />
      <About />
      <Menu />
      <Offers />
      <Gallery />
      <Reserve />
      <Footer />
    </div>
  );
}

function Nav() {
  const [open, setOpen] = useState(false);
  const links = [
    { href: "#menu", label: "Menu" },
    { href: "#offers", label: "Offers" },
    { href: "#gallery", label: "Gallery" },
    { href: "#reserve", label: "Reserve" },
  ];
  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-background/80 border-b border-border">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        <a href="#top" className="flex items-center gap-2 font-display font-black text-lg">
          <span className="grid place-items-center h-9 w-9 rounded-full bg-brand-red text-white shrink-0">C</span>
          <span className="truncate">Chin Chin Chu</span>
        </a>
        <nav className="hidden md:flex items-center gap-7 font-semibold">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="text-lg hover:text-brand-red transition">{l.label}</a>
          ))}
          <a href="#reserve" className="rounded-full bg-brand-ink text-md text-brand-cream px-5 py-2.5 hover:bg-brand-red transition">
            Book a Table
          </a>
        </nav>
        <button
          aria-label="Open menu"
          onClick={() => setOpen((o) => !o)}
          className="md:hidden grid place-items-center h-10 w-10 rounded-full bg-brand-ink text-brand-cream"
        >
          <div className="space-y-1">
            <span className="block w-4 h-0.5 bg-current" />
            <span className="block w-4 h-0.5 bg-current" />
            <span className="block w-4 h-0.5 bg-current" />
          </div>
        </button>
      </div>
      {open && (
        <div className="md:hidden border-t border-border bg-background">
          <div className="px-4 py-3 flex flex-col gap-1">
            {links.map((l) => (
              <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="py-3 font-semibold border-b border-border/60">
                {l.label}
              </a>
            ))}
            <a href="#reserve" onClick={() => setOpen(false)} className="mt-3 rounded-full bg-brand-red text-white text-center py-3 font-semibold">
              Book a Table
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="absolute inset-0">
        <img src={heroImg} alt="Chin Chin Chu vibrant interior with panda mural and red lanterns" className="w-full h-full object-cover" width={1920} height={1280} />
        <div className="absolute inset-0 bg-gradient-to-b from-brand-ink/65 via-brand-ink/75 to-brand-ink/90" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-20 pb-24 sm:pt-28 sm:pb-36 lg:pt-36 lg:pb-44">
        <div className="max-w-3xl text-brand-cream">
          <div className="inline-flex items-center gap-2 rounded-full bg-brand-yellow text-brand-ink px-3 py-1.5 text-xs font-bold uppercase tracking-wider">
            <Award className="h-3.5 w-3.5" /> Best Asian Casual Dining
          </div>
          <h1 className="mt-5 font-display font-black text-4xl sm:text-6xl lg:text-7xl leading-[1.02]">
            Discover Bold <span className="text-brand-yellow">Pan-Asian</span> Flavors at Chin Chin Chu
          </h1>
          <p className="mt-5 text-base sm:text-lg text-brand-cream/85 max-w-xl">
            Sushi • Dim Sum • Wok • Brunch & more — in the heart of Juhu. Shrimply good food, Udon wanna miss.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#reserve" className="inline-flex items-center gap-2 rounded-full bg-brand-red text-white px-6 py-3.5 font-semibold shadow-[var(--shadow-pop)] hover:translate-y-[-2px] transition">
              Reserve a Table <ChevronRight className="h-4 w-4" />
            </a>
            <a href="#menu" className="inline-flex items-center gap-2 rounded-full bg-brand-cream text-brand-ink px-6 py-3.5 font-semibold hover:bg-brand-yellow transition">
              View Menu
            </a>
            <a href="https://www.zomato.com" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border-2 border-brand-cream/70 text-brand-cream px-6 py-3.5 font-semibold hover:bg-brand-cream hover:text-brand-ink transition">
              Order Online
            </a>
          </div>

          <div className="mt-10 grid grid-cols-3 gap-3 max-w-lg">
            {[
              { k: "12pm – 1am", v: "Open Daily" },
              { k: "₹2,500", v: "For Two" },
              { k: "4.6★", v: "Loved by Mumbai" },
            ].map((s) => (
              <div key={s.v} className="rounded-2xl bg-brand-cream/10 backdrop-blur border border-brand-cream/15 p-3 sm:p-4">
                <div className="font-display font-black text-base sm:text-xl text-brand-yellow">{s.k}</div>
                <div className="text-[11px] sm:text-xs uppercase tracking-wider text-brand-cream/75">{s.v}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Marquee() {
  const items = ["Unlimited Lazy Lunches", "Sunday Brunch", "Late-Night Delivery", "Award-Winning Sushi", "Full Bar & Cocktails", "Kid-Friendly"];
  const loop = [...items, ...items];
  return (
    <div className="bg-brand-ink text-brand-cream py-3 overflow-hidden border-y-4 border-brand-yellow">
      <div className="flex gap-10 animate-marquee whitespace-nowrap font-display font-black text-lg sm:text-xl uppercase tracking-wider">
        {loop.map((t, i) => (
          <span key={i} className="flex items-center gap-10">
            {t} <Sparkles className="h-5 w-5 text-brand-yellow" />
          </span>
        ))}
      </div>
    </div>
  );
}

function About() {
  return (
    <section id="about" className="relative py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
        <div className="relative">
          <div className="absolute -top-4 -left-4 w-24 h-24 rounded-3xl bg-brand-yellow -z-10" />
          <div className="absolute -bottom-4 -right-4 w-32 h-32 rounded-full bg-brand-blue/20 -z-10" />
          <img src={galleryPanda} alt="Playful panda mural inside Chin Chin Chu" loading="lazy" width={1024} height={1280} className="rounded-3xl shadow-[var(--shadow-card)] object-cover w-full aspect-[4/5]" />
        </div>
        <div>
          <span className="inline-block rounded-full bg-brand-red/10 text-brand-red px-3 py-1 text-xs font-bold uppercase tracking-wider">About Us</span>
          <h2 className="mt-3 font-display font-black text-3xl sm:text-5xl leading-tight">
            Where <span className="text-gradient-pop">pan-Asia</span> meets the spirit of Juhu.
          </h2>
          <p className="mt-5 text-muted-foreground text-base sm:text-lg leading-relaxed">
            A vibrant, youthful canvas of pop colors, playful pandas, and rustic birdcage lights. Cozy yet fancy.
            Built for memorable meals — family dinners, date nights, late-night cravings, and Sunday brunches that
            spill into the afternoon.
          </p>
          <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 gap-3">
            {[
              { icon: UtensilsCrossed, label: "Sushi & Dim Sum" },
              { icon: Sparkles, label: "Craft Cocktails" },
              { icon: Award, label: "Award Winning" },
            ].map(({ icon: Icon, label }) => (
              <div key={label} className="rounded-2xl border border-border bg-card p-4 flex flex-col items-start gap-2 hover:border-brand-red transition">
                <span className="grid place-items-center h-10 w-10 rounded-xl bg-brand-yellow text-brand-ink">
                  <Icon className="h-5 w-5" />
                </span>
                <span className="font-semibold text-sm">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Menu() {
  const [filter, setFilter] = useState("all");
  const filtered = dishes.filter((d) => (filter === "all" ? true : d.type === filter));

  return (
    <section id="menu" className="py-16 sm:py-24 bg-secondary/40">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6">
          <div>
            <span className="inline-block rounded-full bg-brand-blue/10 text-brand-blue px-3 py-1 text-xs font-bold uppercase tracking-wider">Menu</span>
            <h2 className="mt-3 font-display font-black text-3xl sm:text-5xl">Signature dishes</h2>
            <p className="mt-3 text-muted-foreground max-w-xl">Crowd favourites pulled straight from the wok, steamer, and sushi counter.</p>
          </div>
          <div className="flex gap-2 self-start sm:self-end p-1 rounded-full bg-background border border-border">
            {["all", "veg", "non-veg"].map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-4 py-2 rounded-full text-sm font-semibold transition flex items-center gap-1.5 ${filter === f ? "bg-brand-ink text-brand-cream" : "text-muted-foreground hover:text-foreground"
                  }`}
              >
                {f === "veg" && <Leaf className="h-3.5 w-3.5" />}
                {f === "non-veg" && <Drumstick className="h-3.5 w-3.5" />}
                {f === "all" ? "All" : f === "veg" ? "Veg" : "Non-Veg"}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {filtered.map((d) => (
            <article key={d.name} className="group rounded-3xl bg-card overflow-hidden border border-border hover:border-brand-red shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-pop)] transition">
              <div className="relative aspect-[4/3] overflow-hidden">
                <img src={d.img} alt={d.name} loading="lazy" width={1024} height={1024} className="w-full h-full object-cover group-hover:scale-110 transition duration-700" />
                {d.tag && (
                  <span className="absolute top-3 left-3 rounded-full bg-brand-yellow text-brand-ink text-xs font-bold px-3 py-1 uppercase tracking-wider">
                    {d.tag}
                  </span>
                )}
                <span className={`absolute top-3 right-3 grid place-items-center h-7 w-7 rounded-md ${d.type === "veg" ? "bg-brand-green" : "bg-brand-red"}`}>
                  <span className="h-2.5 w-2.5 rounded-full bg-white" />
                </span>
              </div>
              <div className="p-5">
                <h3 className="font-display font-black text-xl">{d.name}</h3>
                <p className="mt-1.5 text-sm text-muted-foreground">{d.desc}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 text-center">
          <a href="https://www.zomato.com" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-brand-ink text-brand-cream px-7 py-3.5 font-semibold hover:bg-brand-red transition">
            See Full Menu <ChevronRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}

function Offers() {
  return (
    <section id="offers" className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <span className="inline-block rounded-full bg-brand-yellow text-brand-ink px-3 py-1 text-xs font-bold uppercase tracking-wider">Offers</span>
          <h2 className="mt-3 font-display font-black text-3xl sm:text-5xl">Eat more, lounge longer.</h2>
          <p className="mt-3 text-muted-foreground">Special menus designed for unhurried days and joyful weekends.</p>
        </div>

        <div className="mt-12 grid md:grid-cols-3 gap-5 sm:gap-6">
          {offers.map((o) => (
            <div key={o.title} className={`relative rounded-3xl overflow-hidden p-7 sm:p-8 ${o.accent} shadow-[var(--shadow-card)] hover:translate-y-[-4px] transition`}>
              <div className="absolute -right-6 -top-6 w-28 h-28 rounded-full bg-white/10" />
              <div className="text-xs font-bold uppercase tracking-wider opacity-80">Starting</div>
              <div className="font-display font-black text-4xl mt-1">{o.price}</div>
              <h3 className="mt-5 font-display font-black text-2xl">{o.title}</h3>
              <p className="mt-2 text-sm opacity-90">{o.desc}</p>
              <a href="#reserve" className="mt-6 inline-flex items-center gap-1.5 font-semibold border-b-2 border-current pb-0.5">
                Reserve now <ChevronRight className="h-4 w-4" />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Gallery() {
  return (
    <section id="gallery" className="py-16 sm:py-24 bg-brand-ink text-brand-cream relative overflow-hidden">
      <div className="absolute inset-x-0 top-0 h-2 checker-bg opacity-40" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6">
          <div>
            <span className="inline-block rounded-full bg-brand-yellow text-brand-ink px-3 py-1 text-xs font-bold uppercase tracking-wider">Ambience</span>
            <h2 className="mt-3 font-display font-black text-3xl sm:text-5xl">Color, comfort & character.</h2>
          </div>
          <p className="text-brand-cream/70 max-w-md">Step inside our Juhu hideout — pop murals, velvet booths, glowing lanterns.</p>
        </div>

        <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          <img src={galleryPanda} alt="Pop art panda mural" loading="lazy" width={1024} height={1280} className="rounded-2xl object-cover w-full aspect-[3/4] hover:scale-[1.02] transition" />
          <img src={gallerySeating} alt="Vibrant restaurant seating with checkered floor" loading="lazy" width={1024} height={1280} className="rounded-2xl object-cover w-full aspect-[3/4] lg:row-span-2 lg:aspect-[3/5] hover:scale-[1.02] transition" />
          <img src={sushi} alt="Sushi platter" loading="lazy" width={1024} height={1024} className="rounded-2xl object-cover w-full aspect-[3/4] hover:scale-[1.02] transition" />
          <img src={galleryCocktails} alt="Tropical mango sangria cocktails" loading="lazy" width={1024} height={1280} className="rounded-2xl object-cover w-full aspect-[3/4] hover:scale-[1.02] transition" />
          <img src={dimsum} alt="Steaming dim sum basket" loading="lazy" width={1024} height={1024} className="rounded-2xl object-cover w-full aspect-[3/4] hover:scale-[1.02] transition col-span-2 lg:col-span-1" />
          <img src={curry} alt="Balinese curry bowl" loading="lazy" width={1024} height={1024} className="rounded-2xl object-cover w-full aspect-[3/4] hover:scale-[1.02] transition hidden lg:block" />
          <img src={dessert} alt="Japanese cotton cheesecake" loading="lazy" width={1024} height={1024} className="rounded-2xl object-cover w-full aspect-[3/4] hover:scale-[1.02] transition hidden lg:block" />
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-6 text-sm text-brand-cream/80">
          <div className="flex items-center gap-2"><Star className="h-4 w-4 text-brand-yellow fill-brand-yellow" /> 4.6 on Zomato</div>
          <div className="flex items-center gap-2"><Award className="h-4 w-4 text-brand-yellow" /> Best Asian Casual Dining</div>
          <a href="https://instagram.com/chinchinchumumbai" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-brand-yellow transition">
            <Instagram className="h-4 w-4" /> @chinchinchumumbai
          </a>
        </div>
      </div>
    </section>
  );
}

function Reserve() {
  const [submitted, setSubmitted] = useState(false);
  return (
    <section id="reserve" className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-10 lg:gap-16 items-start">
        <div>
          <span className="inline-block rounded-full bg-brand-red/10 text-brand-red px-3 py-1 text-xs font-bold uppercase tracking-wider">Reservations</span>
          <h2 className="mt-3 font-display font-black text-3xl sm:text-5xl">Book your table.</h2>
          <p className="mt-3 text-muted-foreground">Tell us when, we'll save the best seat in the house.</p>

          <div className="mt-8 space-y-4">
            <InfoLine icon={<MapPin className="h-5 w-5" />} title="Visit Us">
              Ground Floor, Navaratan Apartment, AB Nair Road, Near Juhu Post Office, Juhu, Mumbai
            </InfoLine>
            <InfoLine icon={<Phone className="h-5 w-5" />} title="Call or WhatsApp">
              <a href="tel:+917304622885" className="hover:text-brand-red">+91 73046 22885</a>
            </InfoLine>
            <InfoLine icon={<Clock className="h-5 w-5" />} title="Open Daily">
              12 noon – 1 AM (Late-night delivery available)
            </InfoLine>
          </div>

          <div className="mt-6 rounded-3xl overflow-hidden border border-border aspect-[4/3]">
            <iframe
              title="Map to Chin Chin Chu"
              src="https://www.google.com/maps?q=Navaratan+Apartment+AB+Nair+Road+Juhu+Mumbai&output=embed"
              className="w-full h-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>

        <form
          onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }}
          className="rounded-3xl bg-card border border-border p-6 sm:p-8 shadow-[var(--shadow-card)]"
        >
          <h3 className="font-display font-black text-2xl">Reserve in seconds</h3>
          <p className="text-sm text-muted-foreground mt-1">We'll confirm via WhatsApp.</p>

          <div className="mt-6 grid sm:grid-cols-2 gap-4">
            <Field label="Full name"><input required className="form-input" placeholder="Your name" /></Field>
            <Field label="Phone"><input required type="tel" className="form-input" placeholder="+91 ..." /></Field>
            <Field label="Date"><input required type="date" className="form-input" /></Field>
            <Field label="Time"><input required type="time" className="form-input" /></Field>
            <Field label="People">
              <select required className="form-input">
                {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => <option key={n}>{n}</option>)}
                <option>9+</option>
              </select>
            </Field>
            <Field label="Occasion (optional)">
              <select className="form-input">
                <option>Casual</option><option>Birthday</option><option>Anniversary</option><option>Date</option><option>Business</option>
              </select>
            </Field>
          </div>
          <Field label="Special requests" className="mt-4">
            <textarea rows={3} className="form-input resize-none" placeholder="Allergies, seating preferences..." />
          </Field>

          <button type="submit" className="mt-6 w-full rounded-full bg-brand-red text-white py-3.5 font-semibold hover:bg-brand-ink transition">
            {submitted ? "Request sent ✓ We'll be in touch!" : "Request Reservation"}
          </button>
          <p className="mt-3 text-xs text-muted-foreground text-center">By booking you agree to our hospitality terms.</p>
        </form>
      </div>

      <style>{`.form-input { width: 100%; border-radius: 0.75rem; border: 1px solid var(--color-border); background: var(--color-background); padding: 0.7rem 0.9rem; font-size: 0.95rem; outline: none; transition: border-color .2s, box-shadow .2s; }
      .form-input:focus { border-color: var(--brand-red); box-shadow: 0 0 0 3px oklch(0.58 0.22 25 / 0.15); }`}</style>
    </section>
  );
}

function Field({ label, children, className = "" }) {
  return (
    <label className={`block ${className}`}>
      <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">{label}</span>
      <div className="mt-1.5">{children}</div>
    </label>
  );
}

function InfoLine({ icon, title, children }) {
  return (
    <div className="flex gap-4 items-start">
      <span className="grid place-items-center h-11 w-11 shrink-0 rounded-2xl bg-brand-yellow text-brand-ink">{icon}</span>
      <div className="min-w-0">
        <div className="font-display font-black">{title}</div>
        <div className="text-sm text-muted-foreground">{children}</div>
      </div>
    </div>
  );
}

function Footer() {
  return (
    <footer className="bg-brand-ink text-brand-cream pt-16 pb-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
        <div>
          <div className="flex items-center gap-2 font-display font-black text-xl">
            <span className="grid place-items-center h-10 w-10 rounded-full bg-brand-red">C</span>
            Chin Chin Chu
          </div>
          <p className="mt-4 text-sm text-brand-cream/70 max-w-xs">
            Shrimply good food, Udon wanna miss. Pan-Asian flavors, served with love in Juhu.
          </p>
        </div>
        <div>
          <div className="font-display font-black mb-3 text-brand-yellow">Visit</div>
          <p className="text-sm text-brand-cream/70">Navaratan Apartment, AB Nair Road, Juhu, Mumbai</p>
          <p className="text-sm mt-2 text-brand-cream/70">12 noon – 1 AM, daily</p>
        </div>
        <div>
          <div className="font-display font-black mb-3 text-brand-yellow">Quick Links</div>
          <ul className="space-y-2 text-sm">
            {["Menu", "Offers", "Gallery", "Reserve"].map((l) => (
              <li key={l}><a href={`#${l.toLowerCase()}`} className="hover:text-brand-yellow">{l}</a></li>
            ))}
          </ul>
        </div>
        <div>
          <div className="font-display font-black mb-3 text-brand-yellow">Get in Touch</div>
          <a href="tel:+917304622885" className="block text-sm hover:text-brand-yellow">+91 73046 22885</a>
          <a href="https://instagram.com/chinchinchumumbai" target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex items-center gap-2 rounded-full bg-brand-cream/10 hover:bg-brand-red px-4 py-2 text-sm transition">
            <Instagram className="h-4 w-4" /> @chinchinchumumbai
          </a>
        </div>
      </div>
      <div className="mt-12 border-t border-brand-cream/10 pt-6 text-center text-xs text-brand-cream/50">
        © {new Date().getFullYear()} Chin Chin Chu. All rights reserved. Crafted with chopsticks & love.
      </div>
    </footer>
  );
}
