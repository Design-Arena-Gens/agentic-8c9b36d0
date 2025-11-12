'use client';

import { useMemo, useState } from "react";
import { destinations } from "@/data/destinations";
import type { Destination } from "@/data/destinations";
import { generatePlan } from "@/lib/generator";
import type { GeneratedPlan, GenerationSettings, Platform, ToneStyle } from "@/lib/generator";

const toneOptions: { label: string; value: ToneStyle }[] = [
  { label: "Editorial", value: "editorial" },
  { label: "Playful Luxe", value: "playful" },
  { label: "Minimalist", value: "minimalist" }
];

const platformOptions: { label: string; value: Platform }[] = [
  { label: "Instagram", value: "instagram" },
  { label: "TikTok", value: "tiktok" },
  { label: "Pinterest", value: "pinterest" },
  { label: "LinkedIn", value: "linkedin" }
];

function toTitleCase(value: string) {
  return value.replace(/\w\S*/g, (chunk) => chunk[0].toUpperCase() + chunk.slice(1));
}

const defaultCallToAction = "Secure your private itinerary curation with our concierge team.";

export function TravelAgent() {
  const [destinationId, setDestinationId] = useState(destinations[0]?.id ?? "");
  const [tone, setTone] = useState<ToneStyle>("editorial");
  const [selectedPlatforms, setSelectedPlatforms] = useState<Platform[]>(["instagram", "tiktok"]);
  const [callToAction, setCallToAction] = useState(defaultCallToAction);
  const [highlight, setHighlight] = useState("");
  const [customNotes, setCustomNotes] = useState("");
  const destination = useMemo<Destination | undefined>(
    () => destinations.find((item) => item.id === destinationId),
    [destinationId]
  );

  const [plan, setPlan] = useState<GeneratedPlan | null>(() =>
    destination
      ? generatePlan(destination, {
          tone,
          selectedPlatforms,
          callToAction,
          highlight,
          customNotes
        })
      : null
  );

  const handleTogglePlatform = (value: Platform) => {
    setSelectedPlatforms((prev) =>
      prev.includes(value) ? prev.filter((item) => item !== value) : [...prev, value]
    );
  };

  const handleGenerate = () => {
    if (!destination) return;
    const settings: GenerationSettings = {
      tone,
      selectedPlatforms: selectedPlatforms.length ? selectedPlatforms : ["instagram"],
      callToAction: callToAction.trim() || defaultCallToAction,
      highlight,
      customNotes
    };
    setPlan(generatePlan(destination, settings));
  };

  if (!destination) {
    return null;
  }

  return (
    <>
      <header className="page-header">
        <span className="topline">Luxury Travel Content Studio</span>
        <h1 className="page-title">Luxe Voyage Studio</h1>
        <p className="page-subtitle">
          Craft scroll-stopping narratives for ultra-luxury escapes. Build scripts, captions, and
          creative direction that translate opulent moments into shareable stories.
        </p>
      </header>

      <main>
        <section className="card">
          <div className="card-header">
            <h2 className="card-title">Direction Brief</h2>
            <span className="pill">Agent Console</span>
          </div>

          <label htmlFor="destination">Signature Experience</label>
          <select
            id="destination"
            value={destinationId}
            onChange={(event) => setDestinationId(event.target.value)}
          >
            {destinations.map((item) => (
              <option key={item.id} value={item.id}>
                {item.name} · {item.region}
              </option>
            ))}
          </select>

          <div className="grid-two">
            <div>
              <label htmlFor="tone">Tone Architecture</label>
              <div className="toggle-group">
                {toneOptions.map(({ label, value }) => (
                  <button
                    key={value}
                    type="button"
                    className={`toggle ${tone === value ? "active" : ""}`}
                    onClick={() => setTone(value)}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label>Channel Suite</label>
              <div className="toggle-group">
                {platformOptions.map(({ label, value }) => (
                  <button
                    key={value}
                    type="button"
                    className={`toggle ${selectedPlatforms.includes(value) ? "active" : ""}`}
                    onClick={() => handleTogglePlatform(value)}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <label htmlFor="cta">Call to Action</label>
          <input
            id="cta"
            value={callToAction}
            onChange={(event) => setCallToAction(event.target.value)}
            placeholder="Request a private consultation."
          />

          <label htmlFor="highlight">Hero Focus</label>
          <input
            id="highlight"
            value={highlight}
            onChange={(event) => setHighlight(event.target.value)}
            placeholder="e.g. Moonlit cinema suspended over the Indian Ocean"
          />

          <label htmlFor="notes">Styling Notes</label>
          <textarea
            id="notes"
            value={customNotes}
            onChange={(event) => setCustomNotes(event.target.value)}
            placeholder="Add any production callouts, guest personas, product tie-ins..."
          />

          <button type="button" onClick={handleGenerate}>
            Generate Campaign Blueprint
          </button>
        </section>

        {plan && (
          <section className="card">
            <div className="card-header">
              <h2 className="card-title">Campaign Blueprint</h2>
              <span className="pill">Creative Suite</span>
            </div>

            <div className="preview-grid">
              <div className="insight-card">
                <strong>{plan.heroLine}</strong>
                <br />
                {plan.elevatorPitch}
              </div>
              <div className="insight-card">
                {plan.positioning.map((line) => (
                  <div key={line}>{line}</div>
                ))}
              </div>
            </div>

            <div className="mood-board">
              {destination.moodImages.map((mood) => (
                <div
                  key={mood.label}
                  style={{ backgroundImage: `url(${mood.image})` }}
                  aria-label={mood.label}
                >
                  <span>{mood.label}</span>
                </div>
              ))}
            </div>

            <h3 className="card-title" style={{ marginTop: 32 }}>
              Platform Playbooks
            </h3>
            <div className="preview-grid">
              {plan.platforms.map((platform) => (
                <div key={platform.platform} className="content-card">
                  <span className="pill">{toTitleCase(platform.platform)} Play</span>
                  <h3>{platform.hook}</h3>
                  <div className="content-body">
                    <div>
                      <strong>Execution Flow</strong>
                      <br />
                      {platform.body}
                    </div>
                    <div>
                      <strong>Creative Prompts</strong>
                      <ul style={{ paddingLeft: 18, margin: "12px 0 0" }}>
                        {platform.prompts.map((prompt) => (
                          <li key={prompt} style={{ marginBottom: 6 }}>
                            {prompt}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                  <div className="content-tags">
                    {platform.hashtags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <h3 className="card-title" style={{ marginTop: 32 }}>
              Storyline Scaffolding
            </h3>
            <div className="insight-card">
              <strong>Supporting Angles</strong>
              <br />
              {plan.supportingAngles.join(" · ")}
            </div>

            <div className="itinerary">
              {plan.itinerary.map((entry) => (
                <div key={entry.day} className="itinerary-row">
                  <div className="itinerary-day">{entry.day}</div>
                  <div className="itinerary-detail">
                    <strong>{entry.title}</strong>
                    <br />
                    {entry.detail}
                  </div>
                </div>
              ))}
            </div>

            <h3 className="card-title" style={{ marginTop: 32 }}>
              Rollout Intelligence
            </h3>
            <div className="preview-grid columns">
              {plan.insights.map((note) => (
                <div key={note} className="insight-card">
                  {note}
                </div>
              ))}
            </div>

            <h3 className="card-title" style={{ marginTop: 32 }}>
              Production Notes
            </h3>
            <div className="resources">
              {plan.resources.map((resource) => (
                <div key={resource.label} className="resource-item">
                  <strong>{resource.label}</strong>
                  <span>{resource.detail}</span>
                </div>
              ))}
            </div>
          </section>
        )}
      </main>
    </>
  );
}
