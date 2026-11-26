import { useState } from "react";
import ExperienceFields from "./ExperienceFields";

const languages = ["Java", "JavaScript", "Python", "PHP", "TypeScript", "C", "C++", "C#", "Go", "Rust", "Ruby", "Swift", "Kotlin", "Dart", "R", "SQL", "Scala", "Bash"];
const split = text => text.split(",").map(value => value.trim()).filter(Boolean);
const empty = { biography: "", featuredLanguages: [], otherLanguages: [], frameworks: [], libraries: [],
  skills: "", education: "", portfolio: "", workExperience: null };

export default function ProfileEditor({ profile, onSave, onCancel, busy }) {
  const [draft, setDraft] = useState(() => {
    const result = { ...empty };
    for (const key of Object.keys(empty)) result[key] = profile?.[key] ?? empty[key];
    for (const key of ["otherLanguages", "frameworks", "libraries"]) result[key] = result[key].join(", ");
    return result;
  });
  const [error, setError] = useState("");
  const set = (key, value) => setDraft(previous => ({ ...previous, [key]: value }));
  const choices = [...new Set([...languages, ...draft.featuredLanguages, ...split(draft.otherLanguages)])];
  function toggle(language) {
    const selected = draft.featuredLanguages.includes(language);
    set("featuredLanguages", selected ? draft.featuredLanguages.filter(item => item !== language)
      : [...draft.featuredLanguages, language]);
    if (!selected) set("otherLanguages", split(draft.otherLanguages).filter(item => item.toLowerCase() !== language.toLowerCase()).join(", "));
  }
  function submit(event) {
    event.preventDefault();
    const input = { ...draft };
    for (const key of ["otherLanguages", "frameworks", "libraries"]) input[key] = split(input[key]);
    const all = [...input.featuredLanguages, ...input.otherLanguages].map(name => name.toLowerCase());
    if (new Set(all).size !== all.length) return setError("List each language only once.");
    if ([...all, ...input.frameworks, ...input.libraries].some(name => name.length > 80)) return setError("Use at most 80 characters per skill.");
    setError("");
    onSave(input);
  }
  return <form className="profile-form" onSubmit={submit}>
    <h2>{profile ? "Edit profile" : "Create profile"}</h2>
    <label>Biography<textarea maxLength={2000} value={draft.biography} onChange={e => set("biography", e.target.value)} /></label>
    <fieldset><legend>Featured languages ({draft.featuredLanguages.length}/5)</legend>
      <div className="choices">{choices.map(language => <label key={language}><input type="checkbox"
        checked={draft.featuredLanguages.includes(language)} disabled={draft.featuredLanguages.length >= 5 && !draft.featuredLanguages.includes(language)}
        onChange={() => toggle(language)} /> {language}</label>)}</div></fieldset>
    {[["otherLanguages", "Other languages"], ["frameworks", "Frameworks"], ["libraries", "Libraries"]].map(([key, label]) =>
      <label key={key}>{label} (comma-separated)<input value={draft[key]} onChange={e => set(key, e.target.value)} /></label>)}
    <label>Additional skills<input maxLength={255} value={draft.skills} onChange={e => set("skills", e.target.value)} /></label>
    <label>Education<input maxLength={255} value={draft.education} onChange={e => set("education", e.target.value)} /></label>
    <ExperienceFields value={draft.workExperience} onChange={value => set("workExperience", value)} />
    <label>Portfolio / GitHub<input maxLength={255} value={draft.portfolio} onChange={e => set("portfolio", e.target.value)} /></label>
    {error && <p role="alert">{error}</p>}
    <div className="profile-actions"><button disabled={busy}>Save profile</button><button type="button" disabled={busy} onClick={onCancel}>Cancel</button></div>
  </form>;
}
