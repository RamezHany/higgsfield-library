"use client";

import { ImageReveal, Parallax } from "@higgsfield/motion";

const windows = Array.from({ length: 15 }, (_, index) => index);

export function Postcards() {
  return (
    <div className="postcards">
      <figure className="postcard-card">
        <ImageReveal className="postcard-card__frame" direction="up" duration={950}>
          <Parallax className="postcard-card__move" distance={72}>
            <div className="postcard postcard--ice">
              <span className="postcard__sky" />
              <span className="postcard__sun" />
              <span className="postcard__ridge" />
              <span className="postcard__water" />
              <span className="postcard__stamp">I / 64°N</span>
              <span className="postcard__name">Reykjavík · February</span>
            </div>
          </Parallax>
        </ImageReveal>
        <figcaption className="postcard-card__caption">
          <span className="postcard-card__index">01 / North</span>
          <strong>Ice, water, road.</strong>
          <span>06—11 Feb 2026 · 6 days · 8 places</span>
        </figcaption>
      </figure>

      <figure className="postcard-card">
        <ImageReveal className="postcard-card__frame" direction="up" duration={950} delay={90}>
          <Parallax className="postcard-card__move" distance={72} reverse>
            <div className="postcard postcard--lisbon">
              <span className="postcard__facade">
                {windows.map((index) => (
                  <span className="postcard__window" key={index} />
                ))}
              </span>
              <span className="postcard__tiles" />
              <span className="postcard__tram" />
              <span className="postcard__stamp">II / 38°N</span>
              <span className="postcard__name">Lisbon · April</span>
            </div>
          </Parallax>
        </ImageReveal>
        <figcaption className="postcard-card__caption">
          <span className="postcard-card__index">02 / West</span>
          <strong>Tiles, river, hills.</strong>
          <span>17—21 Apr 2026 · 5 days · 8 places</span>
        </figcaption>
      </figure>

      <figure className="postcard-card">
        <ImageReveal className="postcard-card__frame" direction="up" duration={950} delay={180}>
          <Parallax className="postcard-card__move" distance={72}>
            <div className="postcard postcard--kyoto">
              <span className="postcard__moon" />
              <span className="postcard__gate-top" />
              <span className="postcard__gate-left" />
              <span className="postcard__gate-right" />
              <span className="postcard__ground" />
              <span className="postcard__stamp">III / 35°N</span>
              <span className="postcard__name">Kyoto · November</span>
            </div>
          </Parallax>
        </ImageReveal>
        <figcaption className="postcard-card__caption">
          <span className="postcard-card__index">03 / East</span>
          <strong>Gardens, gates, trains.</strong>
          <span>09—15 Nov 2026 · 7 days · 8 places</span>
        </figcaption>
      </figure>
    </div>
  );
}
