import "./developer-workspace.css";

function Brand() {
  return <span className="brand"><span className="logo-mark" aria-hidden="true"><i/><i/><i/></span>
    <span className="brand-name">Dev<em>On</em>Deck</span></span>;
}

export default function DeveloperWorkspace({ user, page, go, edit, logout, children }) {
  const initials = [user.firstName, user.lastName].map(name => name?.[0]).join("").toUpperCase();
  function nav(label, count) {
    return <button className={"nav-item" + (page === label ? " active" : "")} onClick={() => go(label)}>
      {label}{count && <span className="nav-count">{count}</span>}</button>;
  }
  return <div className="dev-workspace"><div className="app">
    <aside className="sidebar">
      <div className="sidebar-top"><Brand/><span className="tag tag--light" title="Jobs, applications, messages and activity metrics show sample data">Demo</span></div>
      <div className="workspace"><span className="workspace-avatar">{initials}</span><span className="workspace-copy"><strong>Personal workspace</strong><span>Developer account</span></span></div>
      <nav className="app-nav" aria-label="Workspace navigation"><span className="nav-label">Workspace</span>
        {nav("Overview")}{nav("Jobs",24)}{nav("Applications")}{nav("Messages",3)}
        <span className="nav-label">Account</span>{nav("My profile")}{nav("Notifications")}
      </nav>
      <div className="side-promo"><strong>Your developer profile.</strong><p>Show recruiters your skills and experience.</p><button onClick={edit}>Complete my profile</button></div>
      <div className="side-user"><span className="avatar">{initials}</span><span className="side-user-copy"><strong>{user.firstName} {user.lastName}</strong><span>Developer</span></span>
        <button className="logout" onClick={logout} title="Sign out" aria-label="Sign out">↩</button></div>
    </aside>
    <div className="app-main"><header className="topbar"><div className="topbar-left"><Brand/>
      <span className="crumb">Developer workspace　/　<strong>{page}</strong></span></div>
      <div className="topbar-right"><div className="view-switch"><button className="active" onClick={() => go("Overview")}>Developer</button><button disabled title="Recruiter account required">Organization</button></div>
      <button className="bell" onClick={() => go("Notifications")} aria-label="Notifications">●</button>
      <button className="avatar top-avatar" onClick={() => go("My profile")} aria-label="My profile">{initials}</button>
      <button className="logout mobile-logout" onClick={logout} aria-label="Sign out">↩</button></div></header>
      <main className="content">{page !== "Overview" && <p className="profile-controls"><button onClick={() => go("Overview")}>← Overview</button></p>}{children}</main>
    </div></div></div>;
}
