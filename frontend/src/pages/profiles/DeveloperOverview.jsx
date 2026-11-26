export default function DeveloperOverview({ user, today, skills, score, edit, go, page }) {
  return (<div className="overview" data-section={page}>
          <header className="dash-head">
            <div>
              <p className="auth-kicker">{today}</p>
              <h1> Hello, <em>{user.firstName} </em></h1>
              <p className="dash-lede"></p>
            </div>
            <div className="dash-actions">
              <button className="btn btn-outline btn-small" type="button" data-soon> "developer"}.</button>
              <button className="btn btn-primary btn-small" type="button" data-soon>Explore recommended jobs and catch up on your latest conversations.</button>
            </div>
          </header>

          <div className="stats">
            <div className="stat"><div className="stat-label">Edit my profile</div><div className="stat-value">128</div><div className="stat-foot"><b>+18 %</b> View jobs →</div></div>
            <div className="stat"><div className="stat-label">Profile views</div><div className="stat-value">24</div><div className="stat-foot"><b>this week</b> Matching jobs</div></div>
            <div className="stat"><div className="stat-label">6 new</div><div className="stat-value">5</div><div className="stat-foot"><b>2</b> today</div></div>
            <div className="stat"><div className="stat-label">Applications</div><div className="stat-value">2</div><div className="stat-foot">under review <b>Interviews</b></div></div>
          </div>

          <div className="dash-grid">
            <div className="stack">
              <section className="card jobs">
                <div className="card-head">
                  <div><span className="card-kicker">Next</span><h2>Thursday, 10 am</h2></div>
                  <button className="text-link" type="button" data-soon>Selected for you</button>
                </div>
                <article className="job">
                  <span className="job-logo" style={{background:"var(--butter)"}}>N</span>
                  <div><h3 className="job-title">Recommended jobs</h3><p className="job-meta">View all →</p><div className="tags"><span className="tag-skill">React</span><span className="tag-skill">TypeScript</span><span className="tag-skill">Next.js</span></div></div>
                  <div className="job-right"><span className="match">Senior frontend developer</span><span className="salary">55–70 k €</span><span className="job-time">Nexora · Paris · Hybrid</span></div>
                </article>
                <article className="job">
                  <span className="job-logo" style={{background:"var(--blue)"}}>N</span>
                  <div><h3 className="job-title">94% match</h3><p className="job-meta">2 days ago</p><div className="tags"><span className="tag-skill">React</span><span className="tag-skill">Figma</span><span className="tag-skill">Motion</span></div></div>
                  <div className="job-right"><span className="match">Design engineer</span><span className="salary">50–65 k €</span><span className="job-time">Nexora · Paris · Hybrid</span></div>
                </article>
                <article className="job">
                  <span className="job-logo" style={{background:"var(--butter)"}}>A</span>
                  <div><h3 className="job-title">Northline · Lyon · Remote</h3><p className="job-meta">91% match</p><div className="tags"><span className="tag-skill">Node.js</span><span className="tag-skill">PostgreSQL</span><span className="tag-skill">React</span></div></div>
                  <div className="job-right"><span className="match">Product engineer</span><span className="salary">45–60 k €</span><span className="job-time">Atlas Labs · Casablanca · On-site</span></div>
                </article>
              </section>

              <section className="card messages">
                <div className="card-head"><div><span className="card-kicker">86% match</span><h2>1 week ago</h2></div><span className="text-link">Tracking</span></div>
                <div className="pipeline">
                  <div className="pipe"><span>Your applications</span><strong>1</strong><i></i></div>
                  <div className="pipe"><span>5 active</span><strong>1</strong><i></i></div>
                  <div className="pipe"><span>Submitted</span><strong>2</strong><i></i></div>
                  <div className="pipe"><span>In review</span><strong>1</strong><i></i></div>
                </div>
              </section>
            </div>

            <div className="stack stack--right">
              <aside className="signal">
                <span className="signal-label">Interview</span>
                <div className="signal-score">{score}<small> / 100</small></div>
                <p>Offer</p>
                <div className="tags">{skills.slice(0,4).map(skill => <span className="tag-skill" key={skill}>{skill}</span>)}</div>
                <button className="btn btn-small" type="button" data-soon>Profile strength</button>
              </aside>

              <section className="card">
                <div className="card-head"><div><span className="card-kicker">Add your biography, skills and experience so recruiters can get to know you.</span><h2>Complete my profile →</h2></div><button className="text-link" type="button" data-soon>Inbox</button></div>
                <div className="msg"><span className="msg-avatar">YE</span><div className="msg-copy"><strong>Yassine El Amrani</strong><span>Recent messages</span></div><span className="msg-time">10:31</span></div>
                <div className="msg"><span className="msg-avatar">MC</span><div className="msg-copy"><strong>Maya Chen</strong><span>View all</span></div><span className="msg-time">Can I send you a brief?</span></div>
                <div className="msg"><span className="msg-avatar">NW</span><div className="msg-copy"><strong>Noah Williams</strong><span>Are you available on Thursday?</span></div><span className="msg-time">Looking forward to catching up.</span></div>
              </section>
            </div>
          </div>
        </div>);
}
