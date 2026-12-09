
import { Link } from "react-router-dom";
import "./developer-workspace.css";

function Brand() {
  return <Link to="/" className="brand" aria-label="DevOnDeck home">
    <span className="logo-mark" aria-hidden="true"><i/><i/><i/></span>
    <span className="brand-name">Dev<em>On</em>Deck</span>
  </Link>;
}

export default function DeveloperWorkspace({ user, page, go, edit, logout, children }) {
  const initials = [user.firstName, user.lastName]
    .map(name => name?.[0])
    .join("")
    .toUpperCase();

  function nav(label) {
    return <button
      className={"nav-item" + (page === label ? " active" : "")}
      onClick={() => go(label)}
    >
      {label}
    </button>;
  }

  return <div className="dev-workspace">
    <div className="app">
      <aside className="sidebar">
        <div className="sidebar-top"><Brand/></div>

        <div className="workspace">
          <span className="workspace-avatar">{initials}</span>
          <span className="workspace-copy">
            <strong>Personal workspace</strong>
            <span>Developer account</span>
          </span>
        </div>

        <nav className="app-nav" aria-label="Workspace navigation">
          <span className="nav-label">Workspace</span>
          {nav("Overview")}
          {nav("Jobs")}
          {nav("Applications")}
          {nav("Messages")}
          {nav("Developers")}
          {nav("Organizations")}

          <span className="nav-label">Account</span>
          {nav("My profile")}
          {nav("My CV")}
          {nav("Notifications")}
          <Link className="nav-item" to="/">Home</Link>
        </nav>

        <div className="side-promo">
          <strong>Your developer profile.</strong>
          <p>Show recruiters your skills and experience.</p>
          <button onClick={edit}>Complete my profile</button>
        </div>

        <div className="side-user">
          <span className="avatar">{initials}</span>
          <span className="side-user-copy">
            <strong>{user.firstName} {user.lastName}</strong>
            <span>Developer</span>
          </span>
          <button className="logout" onClick={logout} title="Sign out" aria-label="Sign out">↩</button>
        </div>
      </aside>

      <div className="app-main">
        <header className="topbar">
          <div className="topbar-left">
            <Brand/>
            <span className="crumb">
              Developer workspace　/　<strong>{page}</strong>
            </span>
          </div>

          <div className="topbar-right">
            <div className="view-switch">
              <button className="active" onClick={() => go("Overview")}>Developer</button>
              <button disabled title="Recruiter account required">Organization</button>
            </div>

            <button className="bell" onClick={() => go("Notifications")} aria-label="Notifications">●</button>
            <button className="avatar top-avatar" onClick={() => go("My profile")} aria-label="My profile">{initials}</button>
            <button className="logout mobile-logout" onClick={logout} aria-label="Sign out">↩</button>
          </div>
        </header>

        <nav className="mobile-workspace-nav" aria-label="Workspace pages">
          <Link to="/">Home</Link>
          <label>
            Workspace
            <select value={page} onChange={e => go(e.target.value)}>
              {[
                "Overview",
                "Jobs",
                "Applications",
                "Messages",
                "Developers",
                "Organizations",
                "My profile",
                "My CV",
                "Notifications"
              ].map(label => <option key={label}>{label}</option>)}
            </select>
          </label>
        </nav>

        <main className="content">
          {page !== "Overview" &&
            <p className="profile-controls">
              <button onClick={() => go("Overview")}>← Overview</button>
            </p>
          }
          {children}
        </main>
      </div>
    </div>
  </div>;
}
