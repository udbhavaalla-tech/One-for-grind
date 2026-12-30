"use client";

import { useMemo, useSyncExternalStore } from "react";

type Step = { step: number; title: string; description: string };
const changeEvent = "ofg-project-progress-change";
const sessionValues = new Map<string, string>();
const unavailableKeys = new Set<string>();
const emptySnapshot = () => "[]";

function subscribe(onChange: () => void) {
  window.addEventListener("storage", onChange);
  window.addEventListener(changeEvent, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(changeEvent, onChange);
  };
}

function readProgress(key: string) {
  if (unavailableKeys.has(key)) return sessionValues.get(key) || "[]";
  try {
    return window.localStorage.getItem(key) || "[]";
  } catch {
    return sessionValues.get(key) || "[]";
  }
}

export default function ProjectChecklist({ projectId, steps }: { projectId: string; steps: Step[] }) {
  const storageKey = "ofg-project-progress:" + projectId;
  const snapshot = useSyncExternalStore(subscribe, () => readProgress(storageKey), emptySnapshot);
  const completed = useMemo(() => {
    try {
      const saved: unknown = JSON.parse(snapshot);
      return Array.isArray(saved)
        ? [...new Set(saved.filter((n): n is number => typeof n === "number" && steps.some(step => step.step === n)))]
        : [];
    } catch {
      return [];
    }
  }, [snapshot, steps]);

  function update(next: number[]) {
    const value = JSON.stringify(next);
    sessionValues.set(storageKey, value);
    try {
      window.localStorage.setItem(storageKey, value);
      unavailableKeys.delete(storageKey);
    } catch {
      unavailableKeys.add(storageKey);
      // Keep the current session usable when browser storage is unavailable.
    }
    window.dispatchEvent(new Event(changeEvent));
  }

  return (
    <div className="project-checklist">
      <div className="checklist-summary">
        <p aria-live="polite">{completed.length} of {steps.length} steps complete</p>
        <button type="button" className="subtle-button" disabled={!completed.length} onClick={() => update([])}>Reset</button>
      </div>
      <div className="motion-progress" role="progressbar" aria-label="Project progress" aria-valuemin={0} aria-valuemax={steps.length} aria-valuenow={completed.length}>
        <span style={{ transform: "scaleX(" + (steps.length ? completed.length / steps.length : 0) + ")" }} />
      </div>
      {steps.map(step => {
        const checked = completed.includes(step.step);
        return (
          <label className="checklist-step" data-complete={checked} key={step.step}>
            <input type="checkbox" checked={checked} onChange={() => update(checked ? completed.filter(n => n !== step.step) : [...completed, step.step])} />
            <span className="path-number">{String(step.step).padStart(2, "0")}</span>
            <span><strong>{step.title}</strong><span className="checklist-description">{step.description}</span></span>
          </label>
        );
      })}
    </div>
  );
}

