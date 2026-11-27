import { useState } from "react";
import { apiRoot, sessionRequest } from "../../services/profileApi";

const fields = [["summary", "Professional summary"], ["experience", "Work experience"], ["education", "Education"], ["skills", "Technical skills"]];

export default function DeveloperCv({ saved }) {
  const [draft, setDraft] = useState(saved.fields);
  const [filename, setFilename] = useState(saved.filename);
  const [file, setFile] = useState(null);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");

  async function submit(event, upload) {
    event.preventDefault();
    const form = event.currentTarget;
    if (upload && (!file || file.size > 5 * 1024 * 1024)) {
      setMessage("Choose a PDF up to 5 MB."); return;
    }
    setBusy(true); setMessage("");
    try {
      const body = upload ? new FormData() : draft;
      if (upload) body.append("file", file);
      const response = await sessionRequest(upload ? "/workspace/cv/file" : "/workspace/cv", "PUT", body);
      if (response.status === 401) { window.location.replace("/signin"); return; }
      if (!response.ok) throw new Error(upload ? "Could not import the file. Choose a valid PDF up to 5 MB." : "Could not save your CV. Try again.");
      const result = await response.json();
      if (upload) { setFilename(result.filename); setFile(null); form.reset(); }
      setMessage(upload ? "PDF saved." : "CV saved.");
    } catch (error) { setMessage(error.message); }
    finally { setBusy(false); }
  }

  return <section className="cv-panel"><h1>My CV</h1>
    <form className="profile-form" onSubmit={event => submit(event, false)}>
      {fields.map(([key,label]) => <label key={key}>{label}<textarea rows={3} maxLength={10000}
        value={draft[key] || ""} onChange={event => setDraft({...draft, [key]:event.target.value})}/></label>)}
      <button className="btn btn-primary" disabled={busy}>Save CV</button>
    </form>
    <form className="profile-form" onSubmit={event => submit(event, true)}>
      <h2>Import a CV</h2>
      {filename && <p>Saved file · <a href={apiRoot + "/workspace/cv/file"}>{filename}</a></p>}
      <label>PDF document (up to 5 MB)<input required type="file" accept=".pdf,application/pdf" onChange={event => setFile(event.target.files[0])}/></label>
      <button className="btn btn-outline" disabled={busy || !file}>{filename ? "Replace PDF" : "Import PDF"}</button>
    </form>
    {message && <p role="status">{message}</p>}
  </section>;
}
