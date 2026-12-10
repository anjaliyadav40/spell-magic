import { useState } from "react";

import Landing from "./components/Landing";
import Spellbook from "./components/Spellbook";
import MagicCamera from "./components/MagicCamera";

import "./App.css";

function App() {
  const [view, setView] =
    useState("landing");

  const [initialSpell, setInitialSpell] =
    useState("bloom");

  function castSpell(spellId) {
    setInitialSpell(spellId);
    setView("workspace");
  }

  // ------------------------------------------
  // LANDING
  // ------------------------------------------

  if (view === "landing") {
    return (
      <Landing
        onStart={() =>
          setView("spellbook")
        }
      />
    );
  }

  // ------------------------------------------
  // SPELLBOOK
  // ------------------------------------------

  if (view === "spellbook") {
    return (
      <Spellbook
        onBack={() =>
          setView("landing")
        }
        onCast={castSpell}
      />
    );
  }

  // ------------------------------------------
  // MAGIC CAMERA
  // ------------------------------------------

  return (
    <div className="app">
      <MagicCamera
        initialSpell={initialSpell}
        onOpenSpellbook={() =>
          setView("spellbook")
        }
      />
    </div>
  );
}

export default App;
