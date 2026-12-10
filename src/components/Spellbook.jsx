import { ArrowLeft } from "lucide-react";
import { spells } from "../constants/spells";

function Spellbook({ onBack, onCast }) {
  return (
    <main className="spellbook-page">
      <div className="landing-nebula nebula-one" />
      <div className="landing-nebula nebula-two" />

      <div className="spellbook-inner">
        <header className="spellbook-header">
          <button
            type="button"
            className="spellbook-back"
            onClick={onBack}
          >
            <ArrowLeft size={16} />
            Back
          </button>

          <div className="magic-brand">
            <span>✦</span>
            SPELL MAGIC
          </div>
        </header>

        <section className="spellbook-intro">
          <p className="landing-eyebrow">
            THE SPELLBOOK
          </p>

          <h1 className="spellbook-title">
            Choose your spell
          </h1>

          <p className="spellbook-subtitle">
            Each spell answers to a gesture.
            Hold a pose steady for a moment to
            cast it.
          </p>
        </section>

        <section className="spellbook-grid">
          {spells.map((spell) => (
            <article
              key={spell.id}
              className="spell-card"
            >
              <div className="spell-card-head">
                <span className="spell-card-icon">
                  {spell.icon}
                </span>

                <div>
                  <h2>{spell.name}</h2>

                  <span className="spell-card-hands">
                    {spell.hands === 1
                      ? "One hand"
                      : "Two hands"}
                  </span>
                </div>
              </div>

              <p className="spell-card-description">
                {spell.description}
              </p>

              <div className="spell-card-gesture">
                <span>Gesture</span>
                {spell.gesture}
              </div>

              <ol className="spell-card-steps">
                {spell.steps.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>

              <button
                type="button"
                className="spell-card-cast"
                onClick={() => onCast(spell.id)}
              >
                Cast {spell.name}
                <span className="button-arrow">
                  →
                </span>
              </button>
            </article>
          ))}
        </section>

        <div className="spellbook-footer">
          <button
            type="button"
            className="landing-start-button"
            onClick={() => onCast(spells[0].id)}
          >
            <span>ENTER THE WORKSPACE</span>
            <span className="button-arrow">
              →
            </span>
          </button>
        </div>
      </div>
    </main>
  );
}

export default Spellbook;
