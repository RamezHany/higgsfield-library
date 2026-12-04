import Link from "next/link";
import { Reveal } from "@higgsfield/motion";

const tools = [
  {
    number: "01",
    name: "Scroll",
    text: "Drive any value from viewport travel. One animation frame loop, passive listeners, no smoothing runtime.",
    href: "/docs#scroll-progress",
  },
  {
    number: "02",
    name: "Reveal",
    text: "Bring copy and media in on entry. Directional travel, clip wipe, scale, or blur.",
    href: "/docs#reveal",
  },
  {
    number: "03",
    name: "Parallax",
    text: "Offset layers against the scroll. Opposing travel gives depth without a 3D engine.",
    href: "/docs#parallax",
  },
  {
    number: "04",
    name: "Pin",
    text: "Hold a full-screen stage while the story moves past it. Progress stays readable.",
    href: "/docs#pinned",
  },
  {
    number: "05",
    name: "Type",
    text: "Stage words and characters on entry, or scrub them one by one with the scroll.",
    href: "/docs#text",
  },
  {
    number: "06",
    name: "Media",
    text: "Scrub a video playhead or draw a canvas frame sequence, frame by frame.",
    href: "/docs#video",
  },
];

const showcases = [
  { number: "01", name: "Marketing studio", technique: "Scroll-led brand film, pinned chapters", href: "/showcase/marketing" },
  { number: "02", name: "Pen brand", technique: "Macro product reveal, clip-wipe detail", href: "/showcase/pen" },
  { number: "03", name: "Clothing brand", technique: "Lookbook pin sequence, staged type", href: "/showcase/clothing" },
  { number: "04", name: "Sticker brand", technique: "Tactile parallax pack, color burst", href: "/showcase/stickers" },
  { number: "05", name: "Architecture studio", technique: "Fly-through landing, frame scrub", href: "/showcase/architecture" },
  { number: "06", name: "Coffee roaster", technique: "Brew story, scroll-scrub video", href: "/showcase/coffee" },
  { number: "07", name: "Sneaker label", technique: "Orbit turntable, hotspot tour", href: "/showcase/sneaker" },
  { number: "08", name: "Music festival", technique: "Kinetic lineup typography", href: "/showcase/festival" },
  { number: "09", name: "Real estate studio", technique: "Plan reveals, pinned tour, survey plates", href: "/showcase/realestate" },
  { number: "10", name: "Restaurant", technique: "Service chapters, menu reveals, progress rail", href: "/showcase/restaurant" },
  { number: "11", name: "Perfume house", technique: "Scent pyramid, pinned tiers, flacon reveals", href: "/showcase/perfume" },
  { number: "12", name: "Skincare lab", technique: "Formula dial, routine reveals, scroll scrub", href: "/showcase/skincare" },
  { number: "13", name: "Fintech app", technique: "Ledger scrub, close sequence, editorial charts", href: "/showcase/fintech" },
  { number: "14", name: "Travel agency", technique: "Pinned route, postcard reveals, departures", href: "/showcase/travel" },
  { number: "15", name: "Eyewear maker", technique: "Frame rotation, material chapters, plate reveals", href: "/showcase/eyewear" },
  { number: "16", name: "Headphones", technique: "Spectrum scrub, chamber layers, driver reveals", href: "/showcase/headphones" },
  { number: "17", name: "Furniture maker", technique: "Room planes, joinery reveals, pinned assembly", href: "/showcase/furniture" },
  { number: "18", name: "Skate brand", technique: "Kickflip scrub, spot chapters, ply plates", href: "/showcase/skate" },
  { number: "19", name: "Watch brand", technique: "Movement layers, pinned assembly, dial reveals", href: "/showcase/watch" },
  { number: "20", name: "Electric car", technique: "Drive scrub, scene chapters, silhouette reveals", href: "/showcase/car" },
  { number: "21", name: "Bakery", technique: "Dough fold scrub, bake chapters, loaf reveals", href: "/showcase/bakery" },
  { number: "22", name: "Jewelry studio", technique: "Ring assembly pin, stone reveals, detail plates", href: "/showcase/jewelry" },
  { number: "23", name: "Gaming studio", technique: "World chapters, level-map scrub, field plates", href: "/showcase/gaming" },
  { number: "24", name: "Photography portfolio", technique: "Series walk, gallery rail, print reveals", href: "/showcase/photography" },
  { number: "25", name: "Record label", technique: "Vinyl pin, track timeline, sleeve reveals", href: "/showcase/record" },
  { number: "26", name: "Fitness gym", technique: "Rep counter, set sequence, floor plates", href: "/showcase/fitness" },
  { number: "27", name: "Design studio", technique: "Specimen scrub, process pin, case plates", href: "/showcase/designstudio" },
  { number: "28", name: "Architecture magazine", technique: "Issue spread, cover plates, section pin", href: "/showcase/magazine" },
  { number: "29", name: "Florist", technique: "Stem assembly pin, bouquet reveals, placement ledger", href: "/showcase/florist" },
  { number: "30", name: "Juice brand", technique: "Press cycle scrub, blend chapters, bottle plates", href: "/showcase/juice" },
  { number: "31", name: "Tea house", technique: "Steep timer, leaf chapters, tin reveals", href: "/showcase/tea" },
  { number: "32", name: "Bookstore", technique: "Shelf walk, cover reveals, type plates", href: "/showcase/bookstore" },
  { number: "33", name: "Craft brewery", technique: "Brew stages pin, can labels, process rail", href: "/showcase/brewery" },
  { number: "34", name: "Distillery", technique: "Distillation layers, ABV scrub, bottle plates", href: "/showcase/spirits" },
  { number: "35", name: "Backpack maker", technique: "Compartment pin, material plates, carry modes", href: "/showcase/backpack" },
  { number: "36", name: "Running club", technique: "Pace scrub, mile markers, route plates", href: "/showcase/running" },
  { number: "37", name: "Interior studio", technique: "Room assembly pin, material plates, joinery", href: "/showcase/interior" },
  { number: "38", name: "Security company", technique: "Shield layers, threat scrub, response rail", href: "/showcase/cybersecurity" },
  { number: "39", name: "Film studio", technique: "Shot sequence pin, timecode, frame plates", href: "/showcase/film" },
  { number: "40", name: "Makeup brand", technique: "Shade scrub, colour chapters, compact plates", href: "/showcase/makeup" },
  { number: "41", name: "Hair salon", technique: "Cut chapters pin, style plates, finish rail", href: "/showcase/salon" },
  { number: "42", name: "Pet brand", technique: "Leash scrub, care chapters, product plates", href: "/showcase/pet" },
  { number: "43", name: "Baby brand", technique: "Growth stages pin, layette reveals, size system", href: "/showcase/baby" },
  { number: "44", name: "Candle studio", technique: "Burn scrub, wax layers, batch plates", href: "/showcase/candle" },
  { number: "45", name: "Ceramics studio", technique: "Throwing stages pin, vessel reveals", href: "/showcase/ceramics" },
  { number: "46", name: "Plant shop", technique: "Leaf assembly pin, pot plates, care cards", href: "/showcase/plant" },
  { number: "47", name: "Chocolate maker", technique: "Temper scrub, making chapters, bar plates", href: "/showcase/chocolate" },
  { number: "48", name: "Ice cream brand", technique: "Scoop stack pin, tub-label reveals", href: "/showcase/icecream" },
  { number: "49", name: "Hot sauce maker", technique: "Heat scrub, ferment chapters, label plates", href: "/showcase/hotsauce" },
  { number: "50", name: "Camera maker", technique: "Aperture scrub, body chapters, sensor plates", href: "/showcase/camera" },
  { number: "51", name: "Smart home", technique: "Room scenes pin, mesh scrub, device plates", href: "/showcase/smarthome" },
  { number: "52", name: "Design museum", technique: "Hall walk pin, artefact plates, visit ledger", href: "/showcase/museum" },
  { number: "53", name: "Design school", technique: "Curriculum pin, term scrub, work sheets", href: "/showcase/university" },
  { number: "54", name: "Bicycle brand", technique: "Wheel scrub, frame chapters, trail plates", href: "/showcase/bicycle" },
  { number: "55", name: "Outdoor gear", technique: "Terrain pin, pack plates, layer art", href: "/showcase/outdoor" },
  { number: "56", name: "Logistics company", technique: "Route scrub, hub handoff, manifest plates", href: "/showcase/logistics" },
];

export default function Home() {
  return (
    <main className="home">
      <section className="hero">
        <div className="hero__meta">
          <span className="eyebrow">Higgsfield Motion / v0.1.0</span>
          <span className="eyebrow">Next.js · Scroll-native</span>
        </div>

        <h1 className="hero__title">
          <Reveal as="span" className="hero__line" variant="up" duration={900}>
            MOTION
          </Reveal>
          <Reveal
            as="span"
            className="hero__line hero__line--outline"
            variant="up"
            delay={110}
            duration={900}
          >
            THAT EARNS
          </Reveal>
          <Reveal
            as="span"
            className="hero__line hero__line--accent"
            variant="up"
            delay={220}
            duration={900}
          >
            ATTENTION.
          </Reveal>
        </h1>

        <div className="hero__foot">
          <p className="hero__lead">
            Scroll-native motion primitives for Next.js. Built from the techniques
            behind cinematic brand sites, written from scratch.
          </p>
          <div className="hero__actions">
            <Link className="button button--solid" href="/docs">
              Read the docs
            </Link>
            <Link className="button" href="#effects">
              See the effects
            </Link>
          </div>
        </div>

        <div className="hero__cue">
          <span>Scroll to explore</span>
          <span className="hero__cue-line" aria-hidden="true" />
        </div>
      </section>

      <div className="ticker" aria-hidden="true">
        <span>Scroll / Scrub / Reveal / Pin / Repeat /</span>
        <span>Scroll / Scrub / Reveal / Pin / Repeat /</span>
        <span>Scroll / Scrub / Reveal / Pin / Repeat /</span>
      </div>

      <section className="section" id="effects">
        <header className="section__head">
          <span className="eyebrow">01 / Tools</span>
          <h2>Six primitives.<br />One vocabulary.</h2>
          <p>
            Every effect on this site uses the package. Nothing is borrowed from a
            template, and nothing needs a second animation library.
          </p>
        </header>

        <div className="tool-grid">
          {tools.map((tool) => (
            <Link className="tool" href={tool.href} key={tool.number}>
              <span className="tool__number">{tool.number}</span>
              <span className="tool__name">{tool.name}</span>
              <span className="tool__text">{tool.text}</span>
              <span className="tool__arrow" aria-hidden="true">↗</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="section section--showcase" id="showcase">
        <header className="section__head">
          <span className="eyebrow">02 / Showcase queue</span>
          <h2>Brand sites,<br />built to move.</h2>
          <p>
            Each showcase will live in its own Next.js repo and deploy to Vercel.
            These are examples, not a cap — more trending brands are welcome.
          </p>
        </header>

        <div className="showcase-grid">
          {showcases.map((showcase) => (
            <Link className="showcase" href={showcase.href} key={showcase.number}>
              <div className="showcase__top">
                <span className="showcase__number">{showcase.number}</span>
                <span className="showcase__status">Live</span>
              </div>
              <div className="showcase__name">{showcase.name}</div>
              <div className="showcase__technique">{showcase.technique}</div>
              <div className="showcase__bars" aria-hidden="true">
                <span />
                <span />
                <span />
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="section section--principles">
        <header className="section__head">
          <span className="eyebrow">03 / Principles</span>
          <h2>What this library is.</h2>
        </header>
        <div className="principles">
          <div className="principle">
            <span className="principle__number">01</span>
            <h3>No runtime.</h3>
            <p>IntersectionObserver, requestAnimationFrame, and CSS. That is the whole engine.</p>
          </div>
          <div className="principle">
            <span className="principle__number">02</span>
            <h3>Scroll first.</h3>
            <p>Progress, pinning, and scrubbing share one model, so effects compose.</p>
          </div>
          <div className="principle">
            <span className="principle__number">03</span>
            <h3>Quiet by default.</h3>
            <p>Reduced motion turns every effect into a static pose, not a broken page.</p>
          </div>
        </div>
      </section>

      <section className="end-cap">
        <span className="eyebrow">Start here</span>
        <h2>BUILD SOMETHING THAT MOVES.</h2>
        <Link className="button button--solid" href="/docs">
          Open the documentation
        </Link>
      </section>
    </main>
  );
}
