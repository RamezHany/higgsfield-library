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
  { number: "01", name: "Marketing studio", technique: "Scroll-led brand film, pinned chapters" },
  { number: "02", name: "Pen brand", technique: "Macro product reveal, clip-wipe detail" },
  { number: "03", name: "Clothing brand", technique: "Lookbook pin sequence, staged type" },
  { number: "04", name: "Sticker brand", technique: "Tactile parallax pack, color burst" },
  { number: "05", name: "Architecture studio", technique: "Fly-through landing, frame scrub" },
  { number: "06", name: "Coffee roaster", technique: "Brew story, scroll-scrub video" },
  { number: "07", name: "Sneaker label", technique: "Orbit turntable, hotspot tour" },
  { number: "08", name: "Music festival", technique: "Kinetic lineup typography" },
  { number: "09", name: "Real estate studio", technique: "Plan reveals, pinned tour, survey plates" },
  { number: "10", name: "Restaurant", technique: "Service chapters, menu reveals, progress rail" },
  { number: "11", name: "Perfume house", technique: "Scent pyramid, pinned tiers, flacon reveals" },
  { number: "12", name: "Skincare lab", technique: "Formula dial, routine reveals, scroll scrub" },
  { number: "13", name: "Fintech app", technique: "Ledger scrub, close sequence, editorial charts" },
  { number: "14", name: "Travel agency", technique: "Pinned route, postcard reveals, departures" },
  { number: "15", name: "Eyewear maker", technique: "Frame rotation, material chapters, plate reveals" },
  { number: "16", name: "Headphones", technique: "Spectrum scrub, chamber layers, driver reveals" },
  { number: "17", name: "Furniture maker", technique: "Room planes, joinery reveals, pinned assembly" },
  { number: "18", name: "Skate brand", technique: "Kickflip scrub, spot chapters, ply plates" },
  { number: "19", name: "Watch brand", technique: "Movement layers, pinned assembly, dial reveals" },
  { number: "20", name: "Electric car", technique: "Drive scrub, scene chapters, silhouette reveals" },
  { number: "21", name: "Bakery", technique: "Dough fold scrub, bake chapters, loaf reveals" },
  { number: "22", name: "Jewelry studio", technique: "Ring assembly pin, stone reveals, detail plates" },
  { number: "23", name: "Gaming studio", technique: "World chapters, level-map scrub, field plates" },
  { number: "24", name: "Photography portfolio", technique: "Series walk, gallery rail, print reveals" },
  { number: "25", name: "Record label", technique: "Vinyl pin, track timeline, sleeve reveals" },
  { number: "26", name: "Fitness gym", technique: "Rep counter, set sequence, floor plates" },
  { number: "27", name: "Design studio", technique: "Specimen scrub, process pin, case plates" },
  { number: "28", name: "Architecture magazine", technique: "Issue spread, cover plates, section pin" },
  { number: "29", name: "Florist", technique: "Stem assembly pin, bouquet reveals, placement ledger" },
  { number: "30", name: "Juice brand", technique: "Press cycle scrub, blend chapters, bottle plates" },
  { number: "31", name: "Tea house", technique: "Steep timer, leaf chapters, tin reveals" },
  { number: "32", name: "Bookstore", technique: "Shelf walk, cover reveals, type plates" },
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
            <div className="showcase" key={showcase.number}>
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
            </div>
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
