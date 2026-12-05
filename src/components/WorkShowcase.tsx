"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { WORK_ITEMS, type WorkCategory, type WorkScreen } from "@/data/work";

type FilterValue = "all" | WorkCategory;

const FILTERS: { value: FilterValue; label: string }[] = [
  { value: "all", label: "All work" },
  { value: "own-products", label: "Ventures" },
  { value: "client-work", label: "Client & external" },
];

function BrowserPreview({ screens }: { screens: WorkScreen[] }) {
  const [activeId, setActiveId] = useState(screens[0]?.id ?? "");
  const activeScreen = screens.find((s) => s.id === activeId) ?? screens[0];

  if (!activeScreen) return null;

  return (
    <div className="browser-frame">
      <div className="browser-bar">
        <span className="browser-dots" aria-hidden="true">
          <span className="dot dot-coral" />
          <span className="dot dot-marigold" />
          <span className="dot dot-green" />
        </span>
        <span className="browser-url">{activeScreen.url}</span>
      </div>

      <div className="browser-viewport">
        <Image
          key={activeScreen.src}
          src={activeScreen.src}
          alt={activeScreen.alt}
          fill
          sizes="(max-width: 960px) 100vw, 540px"
          className="browser-img"
        />
      </div>

      {screens.length > 1 && (
        <div className="screen-tabs" role="tablist" aria-label="Product screens">
          {screens.map((screen) => (
            <button
              key={screen.id}
              type="button"
              role="tab"
              aria-selected={screen.id === activeScreen.id}
              className="screen-tab"
              onClick={() => setActiveId(screen.id)}
            >
              {screen.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function KeptPreview() {
  return (
    <div className="kept-frame" aria-label="Preview of Kept family and SEND routine planner">
      <div className="kept-header">
        <div>
          <span className="kept-kicker">Kept preview</span>
          <p className="kept-title">Today&apos;s calm plan</p>
        </div>
        <span className="kept-pill">Limited trials</span>
      </div>

      <ul className="kept-timeline">
        <li className="kept-item">
          <span className="dot dot-coral" aria-hidden="true" />
          <div className="kept-item-copy">
            <strong>Morning visual checklist</strong>
            <span>Step-by-step routine before school, shared with both parents</span>
          </div>
          <span className="kept-tag">SEND</span>
        </li>

        <li className="kept-item">
          <span className="dot dot-green" aria-hidden="true" />
          <div className="kept-item-copy">
            <strong>Occupational therapy notes</strong>
            <span>Key reminders saved in one place for carers and family</span>
          </div>
          <span className="kept-tag">Family</span>
        </li>

        <li className="kept-item">
          <span className="dot dot-marigold" aria-hidden="true" />
          <div className="kept-item-copy">
            <strong>Weekend pickup handover</strong>
            <span>Clear timing and quiet transition cue shared with trusted circle</span>
          </div>
          <span className="kept-tag">Community</span>
        </li>
      </ul>
    </div>
  );
}

export function WorkShowcase() {
  const [filter, setFilter] = useState<FilterValue>("all");

  const filtered = WORK_ITEMS.filter(
    (item) => filter === "all" || item.category === filter
  );

  const countLabel =
    filtered.length === 1 ? "1 item shown" : `${filtered.length} items shown`;

  return (
    <>
      <div className="work-controls">
        <div className="filter-group" role="group" aria-label="Filter work by category">
          {FILTERS.map((option) => (
            <button
              key={option.value}
              type="button"
              className="filter-btn"
              aria-pressed={filter === option.value}
              onClick={() => setFilter(option.value)}
            >
              {option.label}
            </button>
          ))}
        </div>
        <p className="work-count" aria-live="polite">
          {countLabel}
        </p>
      </div>

      <div className="work-grid">
        {filtered.map((item) => (
          <article
            key={item.id}
            className={`work-card${item.wide ? " is-wide" : ""}`}
            data-category={item.category}
          >
            <div className="work-content">
              <div className="card-top">
                <span className="badge">
                  <span className={`dot ${item.dotClass}`} aria-hidden="true" />
                  {item.categoryLabel}
                </span>
                <span className="card-meta">{item.timeframe}</span>
              </div>

              <h3>{item.title}</h3>
              <p className="card-body">{item.summary}</p>
              <p className="work-outcome">{item.outcome}</p>

              <div className="tag-row">
                {item.stack.map((tech) => (
                  <span key={tech} className="tag">
                    {tech}
                  </span>
                ))}
              </div>

              {item.links.length > 0 && (
                <div className="work-links">
                  {item.links.map((linkItem) =>
                    linkItem.external ? (
                      <a
                        key={linkItem.href}
                        href={linkItem.href}
                        className="work-link"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {linkItem.label}
                      </a>
                    ) : (
                      <Link key={linkItem.href} href={linkItem.href} className="work-link">
                        {linkItem.label}
                      </Link>
                    )
                  )}
                </div>
              )}
            </div>

            {item.screens && item.screens.length > 0 && (
              <BrowserPreview screens={item.screens} />
            )}

            {item.preview === "kept" && <KeptPreview />}
          </article>
        ))}
      </div>
    </>
  );
}
