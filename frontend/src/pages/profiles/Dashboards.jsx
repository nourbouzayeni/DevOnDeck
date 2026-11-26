import { useEffect, useState } from "react";
import { Link, Navigate, useNavigate, useParams } from "react-router-dom";
import { profileRequest } from "../../services/profileApi";
import ProfileEditor from "./ProfileEditor";
import "./profiles.css";

function useResource(path, allowMissing = false) {
  const [state, setState] = useState({});
  useEffect(() => {
    let active = true;
    profileRequest(path).then(data => { if (active) setState({ path, data }); })
      .catch(err => { if (active) setState(allowMissing && err.status === 404 ? { path, data: null } : { path, error: err.message }); });
    return () => { active = false; };
  }, [path, allowMissing]);
  return [state.path === path ? state : {}, data => setState({ path, data })];
}

function Feedback({ state }) {
  return state.error ? <p role="alert">{state.error}</p> : <p role="status">Loading…</p>;
}

export function Dashboard({ role }) {
  const [session] = useResource("/auth/me");
  const [error, setError] = useState("");
  const navigate = useNavigate();
  if (!session.data) return <Feedback state={session} />;
  const user = session.data;
  const developer = user.role === "DEVELOPER";
  const home = developer ? "/developer-dashboard" : "/recruiter-dashboard";
  if (role !== user.role) return <Navigate to={home} replace />;
  async function logout() {
    try { await profileRequest("/auth/logout", "POST"); navigate("/signin", { replace: true }); }
    catch (err) { setError(err.message); }
  }
  return <div className="profile-shell">
    <aside className="profile-sidebar"><strong>Dev<i>On</i>Deck.</strong>
      <span>{developer ? "Developer workspace" : "Recruiter workspace"}</span>
      <Link to={home}>{developer ? "My dashboard" : "Developer directory"}</Link>
    </aside>
    <main><header className="profile-top"><span>{developer ? "My workspace" : "Talent search"}</span><button onClick={logout}>Sign out</button></header>
      <div className="profile-content">{error && <p role="alert">{error}</p>}
        {developer ? <DeveloperHome user={user} /> : <RecruiterHome />}</div>
    </main></div>;
}

const groups = [["featuredLanguages", "Featured languages"], ["otherLanguages", "Other languages"], ["frameworks", "Frameworks"], ["libraries", "Libraries"]];
function allSkills(p) {
  return [...new Set([...groups.flatMap(([key]) => p[key]), ...(p.skills || "").split(",").map(s => s.trim()).filter(Boolean)])];
}
function Chips({ items }) {
  return <div className="profile-chips">{items.map(item => <span key={item}>{item}</span>)}</div>;
}
function Details({ profile: p }) {
  return <article className="profile-card profile-details">
    <h2>Professional profile</h2><p>{p.biography || "No biography added yet."}</p>
    {groups.map(([key, title]) => p[key].length > 0 && <section key={key}><h3>{title}</h3><Chips items={p[key]} /></section>)}
    {p.skills && <section><h3>Additional skills</h3><p>{p.skills}</p></section>}
    {p.education && <section><h3>Education</h3><p>{p.education}</p></section>}
    {(p.experience || p.workExperience) && <section><h3>Work experience</h3>
      {p.workExperience && <><strong>{p.workExperience.role} · {p.workExperience.company}</strong><p>{p.workExperience.duties}</p></>}
      {p.experience && <p>{p.experience}</p>}</section>}
    {p.portfolio && <section><h3>Portfolio / GitHub</h3><p>{/^https?:\/\//i.test(p.portfolio)
      ? <a href={p.portfolio} target="_blank" rel="noreferrer">{p.portfolio}</a> : p.portfolio}</p></section>}
  </article>;
}
function DeveloperHome({ user }) {
  const [state, setProfile] = useResource("/profiles/me", true);
  const [editing, setEditing] = useState(false);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [today] = useState(() => new Date().toLocaleDateString("en", { weekday: "long", month: "long", day: "numeric" }));
  const p = state.data;
  async function save(input) {
    setBusy(true); setMessage("");
    try {
      setProfile(await profileRequest("/profiles/me", p ? "PUT" : "POST", input));
      setEditing(false); setMessage("Profile saved.");
    } catch (err) { setMessage(err.message); } finally { setBusy(false); }
  }
  async function remove() {
    if (!window.confirm("Delete your developer profile? Your login will stay active.")) return;
    setBusy(true);
    try { await profileRequest("/profiles/me", "DELETE"); setProfile(null); setMessage("Profile deleted."); }
    catch (err) { setMessage(err.message); } finally { setBusy(false); }
  }
  if (p === undefined) return <Feedback state={state} />;
  return <><header className="profile-heading"><div><small>{today}</small>
    <h1>Hello, <em>{user.firstName || "developer"}.</em></h1></div>
    {!editing && <button onClick={() => { setMessage(""); setEditing(true); }}>{p ? "Edit profile" : "Create profile"}</button>}</header>
    {message && <p role="status">{message}</p>}
    {editing ? <ProfileEditor profile={p} onSave={save} busy={busy} onCancel={() => setEditing(false)} /> : p ? <>
      <div className="profile-stats">{groups.map(([key, title]) => <div key={key}><small>{title}</small><strong>{p[key].length}</strong></div>)}</div>
      <div className="profile-columns"><Details profile={p} /><aside className="profile-signal"><h2>Featured languages</h2>
        {p.featuredLanguages.length ? <Chips items={p.featuredLanguages} /> : <p>Pick up to five languages to highlight for recruiters.</p>}</aside></div>
      <button className="delete-profile" disabled={busy} onClick={remove}>Delete profile</button>
    </> : <p>Create your profile to appear in the developer directory.</p>}</>;
}
function RecruiterHome() {
  const { id } = useParams();
  const [state] = useResource(id ? "/profiles/" + id : "/profiles");
  const [query, setQuery] = useState("");
  const [skill, setSkill] = useState("");
  if (!state.data) return <Feedback state={state} />;
  if (id) return <><Link to="/recruiter-dashboard">← All developers</Link><h1>{state.data.firstName} {state.data.lastName}</h1><Details profile={state.data} /></>;
  const directory = state.data;
  const results = directory.filter(p => {
    const tags = allSkills(p);
    const text = [p.firstName, p.lastName, p.biography, p.portfolio, ...tags].join(" ").toLowerCase();
    return (!skill || tags.includes(skill)) && text.includes(query.trim().toLowerCase());
  });
  return <><h1>Find developers</h1>
    <label className="directory-search">Search developers<input type="search" value={query} onChange={e => setQuery(e.target.value)} placeholder="Search by name, skill, bio or portfolio" /></label>
    <div className="directory-layout"><aside><label>Skill<select value={skill} onChange={e => setSkill(e.target.value)}><option value="">All skills</option>
      {[...new Set(directory.flatMap(allSkills))].sort().map(s => <option key={s}>{s}</option>)}</select></label></aside>
      <section><p>{results.length} {results.length === 1 ? "developer" : "developers"}</p><div className="talent-grid">
        {results.map(p => <Link className="talent-card" key={p.id} to={"/recruiter-dashboard/developers/" + p.id}>
          <span className="profile-avatar">{p.firstName?.[0]}{p.lastName?.[0]}</span><h2>{p.firstName} {p.lastName}</h2>
          <p>{p.biography || "Developer"}</p><Chips items={allSkills(p)} /></Link>)}</div>
        {!results.length && <p>{directory.length ? "No developers match these filters." : "No developer profiles yet."}</p>}</section></div></>;
}
