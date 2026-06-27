import { useMemo, useState } from "react";
import "./App.css";

type Item = { id: number; label: string; done: boolean };

const productTitle = "Launch Cockpit";
const productTagline = "Stream your startup launch live from Slack to mission control";
const starterItems: Item[] = [
  {
    "id": 1,
    "label": "Connect Slack workspace",
    "done": true
  },
  {
    "id": 2,
    "label": "Configure launch metrics",
    "done": false
  },
  {
    "id": 3,
    "label": "Go live to cockpit",
    "done": false
  }
];

export default function App() {
  const [items, setItems] = useState<Item[]>(starterItems);
  const completed = useMemo(() => items.filter((item) => item.done).length, [items]);

  function toggle(id: number) {
    setItems((current) =>
      current.map((item) => (item.id === id ? { ...item, done: !item.done } : item)),
    );
  }

  return (
    <main className="shell">
      <section className="hero">
        <p className="eyebrow">Genesis build</p>
        <h1>{productTitle}</h1>
        <p className="lede">
          {productTagline}
        </p>
      </section>

      <section className="panel" aria-label="Launch checklist">
        <div className="panelHeader">
          <div>
            <p className="eyebrow">Launch checklist</p>
            <h2>{completed}/{items.length} complete</h2>
          </div>
          <span className="badge">{Math.round((completed / items.length) * 100)}%</span>
        </div>

        <div className="items">
          {items.map((item) => (
            <button
              key={item.id}
              type="button"
              className={item.done ? "item done" : "item"}
              onClick={() => toggle(item.id)}
            >
              <span className="checkbox">{item.done ? "✓" : ""}</span>
              <span>{item.label}</span>
            </button>
          ))}
        </div>
      </section>
    </main>
  );
}
