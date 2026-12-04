"use client";

import { useState, type ReactNode } from "react";
import {
  FrameSequence,
  ImageReveal,
  Parallax,
  PinnedSection,
  Reveal,
  ScrollScrub,
  TextReveal,
} from "@higgsfield/motion";

function DemoFrame({
  label,
  note,
  action,
  children,
}: {
  label: string;
  note?: string;
  action?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="demo">
      <div className="demo__bar">
        <span className="demo__live">Live</span>
        <span className="demo__label">{label}</span>
        {note ? <span className="demo__hint">{note}</span> : null}
        {action}
      </div>
      <div className="demo__stage">{children}</div>
    </div>
  );
}

function ReplayButton({ onClick }: { onClick: () => void }) {
  return (
    <button type="button" className="demo__action" onClick={onClick}>
      Replay
    </button>
  );
}

export function RevealDemo() {
  const [key, setKey] = useState(0);
  return (
    <DemoFrame
      label="Reveal — up, clip, fade"
      action={<ReplayButton onClick={() => setKey((value) => value + 1)} />}
    >
      <div className="demo-reveals" key={key}>
        <Reveal variant="up">
          <span className="demo-word">RISE</span>
        </Reveal>
        <Reveal variant="clip" delay={130}>
          <span className="demo-word demo-word--outline">INTO PLACE</span>
        </Reveal>
        <Reveal variant="fade" delay={260}>
          <span className="demo-caption">INTERSECTIONOBSERVER + CSS. NO ANIMATION DEPENDENCY.</span>
        </Reveal>
      </div>
    </DemoFrame>
  );
}

export function ParallaxDemo() {
  return (
    <DemoFrame label="Parallax — opposing axes" note="Scroll the page">
      <div className="demo-parallax">
        <Parallax distance={140} axis="y">
          <div className="demo-plate demo-plate--a">FOREGROUND</div>
        </Parallax>
        <Parallax distance={90} axis="y" reverse>
          <div className="demo-plate demo-plate--b">BACKGROUND</div>
        </Parallax>
      </div>
    </DemoFrame>
  );
}

export function PinDemo() {
  return (
    <DemoFrame label="PinnedSection — progress" note="Scroll through the hold">
      <PinnedSection length="70vh">
        {(progress) => (
          <div className="demo-pin">
            <div className="demo-pin__meta">
              <span>Pinned stage</span>
              <span>{Math.round(progress * 100)}%</span>
            </div>
            <div className="demo-pin__title">HOLD THE FRAME</div>
            <div className="demo-pin__track">
              <span style={{ transform: `scaleX(${progress})` }} />
            </div>
          </div>
        )}
      </PinnedSection>
    </DemoFrame>
  );
}

export function TextDemo() {
  const [key, setKey] = useState(0);
  return (
    <DemoFrame
      label="TextReveal — characters"
      action={<ReplayButton onClick={() => setKey((value) => value + 1)} />}
    >
      <TextReveal
        key={key}
        as="h3"
        className="demo-headline"
        text="MAKE THE SCROLL COUNT"
        split="chars"
        stagger={26}
      />
    </DemoFrame>
  );
}

export function ImageDemo() {
  const [key, setKey] = useState(0);
  return (
    <DemoFrame
      label="ImageReveal — clip edges"
      action={<ReplayButton onClick={() => setKey((value) => value + 1)} />}
    >
      <div className="demo-image-grid" key={key}>
        <ImageReveal direction="up">
          <div className="demo-art demo-art--one">01</div>
        </ImageReveal>
        <ImageReveal direction="right" delay={180}>
          <div className="demo-art demo-art--two">02</div>
        </ImageReveal>
      </div>
    </DemoFrame>
  );
}

export function ScrubDemo() {
  return (
    <DemoFrame label="ScrollScrub — render prop" note="Scroll the page">
      <ScrollScrub className="demo-scrub" start="enter" end="exit">
        {(progress) => (
          <>
            <div className="demo-scrub__value">
              {progress.toFixed(2).replace(/^0/, "")}
            </div>
            <div className="demo-scrub__bar">
              <span style={{ transform: `scaleX(${progress})` }} />
            </div>
          </>
        )}
      </ScrollScrub>
    </DemoFrame>
  );
}

const frames = Array.from({ length: 24 }, (_, index) => {
  const x = (index / 23) * 500;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="360" viewBox="0 0 640 360"><rect width="640" height="360" fill="#101012"/><rect x="0" y="288" width="640" height="2" fill="#f2efe9" opacity="0.25"/><rect x="${x.toFixed(1)}" y="110" width="130" height="130" fill="#ff4b1f"/><text x="24" y="58" fill="#f2efe9" font-family="Arial, sans-serif" font-size="28" font-weight="700">FRAME ${String(index).padStart(2, "0")}</text></svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
});

export function FramesDemo() {
  return (
    <DemoFrame label="FrameSequence — canvas scrub" note="Scroll the page">
      <FrameSequence
        className="demo-frames"
        frames={frames}
        alt="A red square moving across a dark frame"
      />
    </DemoFrame>
  );
}
