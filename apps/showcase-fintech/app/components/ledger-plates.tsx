"use client";

import { ImageReveal, Parallax } from "@higgsfield/motion";

const statementLines = [
  ["02 Feb", "Card settlement", "1,840.00"],
  ["04 Feb", "Client invoice 118", "12,500.00"],
  ["07 Feb", "Payroll", "18,960.00"],
  ["11 Feb", "Freight supplier", "3,215.40"],
  ["14 Feb", "VAT receipt", "740.16"],
];

const exportLines = [
  ["02/02", "GBP", "1,840.00", "settlement"],
  ["04/02", "GBP", "12,500.00", "receivable"],
  ["07/02", "GBP", "18,960.00", "payroll"],
  ["11/02", "SEK", "3,215.40", "supplier"],
  ["14/02", "GBP", "740.16", "tax"],
];

const rates = [
  ["GBP", "1.0000"],
  ["EUR", "0.8421"],
  ["USD", "1.2684"],
  ["SEK", "11.092"],
  ["JPY", "187.31"],
  ["CHF", "0.9137"],
  ["CAD", "1.7102"],
  ["AUD", "1.9348"],
];

export function LedgerPlates() {
  return (
    <div className="plates">
      <figure className="plate">
        <ImageReveal className="plate__frame" direction="up" duration={950}>
          <Parallax className="plate__move" distance={62}>
            <div className="sheet">
              <div className="sheet__head">
                <span>LEDGER / Period 02</span>
                <span>GBP</span>
              </div>
              {statementLines.map(([date, description, amount]) => (
                <div className="sheet__row" key={description}>
                  <span>{date}</span>
                  <span>{description}</span>
                  <span>{amount}</span>
                </div>
              ))}
              <span className="sheet__total">Balance carried: 41,684.22</span>
              <span className="sheet__stamp">RECONCILED</span>
            </div>
          </Parallax>
        </ImageReveal>
        <figcaption className="plate__caption">
          <span className="plate__index">01 / The record</span>
          <span className="plate__title">A page you can read.</span>
          <span className="plate__text">
            Date, source, category, amount, and the reference back to the original document.
          </span>
        </figcaption>
      </figure>

      <figure className="plate">
        <ImageReveal className="plate__frame" direction="up" duration={950} delay={90}>
          <Parallax className="plate__move" distance={62} reverse>
            <div className="export-card">
              <div className="export-card__head">EXPORT / LEDGER.CSV</div>
              <div className="export-card__columns">
                <span>date</span>
                <span>ccy</span>
                <span>amount</span>
                <span>category</span>
              </div>
              {exportLines.map(([date, currency, amount, category]) => (
                <div className="export-card__row" key={`${date}-${category}`}>
                  <span>{date}</span>
                  <span>{currency}</span>
                  <span>{amount}</span>
                  <span>{category}</span>
                </div>
              ))}
              <span className="export-card__foot">SHA-256 sealed · 412 rows · 14 columns</span>
            </div>
          </Parallax>
        </ImageReveal>
        <figcaption className="plate__caption">
          <span className="plate__index">02 / The handoff</span>
          <span className="plate__title">Bank-grade export.</span>
          <span className="plate__text">
            CSV or PDF, with every adjustment attributed and a digest your auditor can verify.
          </span>
        </figcaption>
      </figure>

      <figure className="plate">
        <ImageReveal className="plate__frame" direction="up" duration={950} delay={180}>
          <Parallax className="plate__move" distance={62}>
            <div className="rates">
              <div className="rates__head">
                <span>Rate card</span>
                <span>140 currencies</span>
              </div>
              <div className="rates__list">
                {rates.map(([code, value]) => (
                  <div className="rates__row" key={code}>
                    <span>{code}</span>
                    <span>{value}</span>
                  </div>
                ))}
              </div>
              <span className="rates__foot">Fixed at 16:00 London · 28 Feb 2026</span>
            </div>
          </Parallax>
        </ImageReveal>
        <figcaption className="plate__caption">
          <span className="plate__index">03 / The range</span>
          <span className="plate__title">One book, many currencies.</span>
          <span className="plate__text">
            Hold balances in 140 currencies and close them against a single published rate.
          </span>
        </figcaption>
      </figure>
    </div>
  );
}
