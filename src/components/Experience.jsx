import React from 'react'
export default function Experience(){
  return (
    <section className="section">
      <h2>Work Experience & Projects</h2>
      <div style={{marginBottom:8}}>
        <strong>Intern Frontend Developer</strong> — Magemen IT Services (June 2023 - Aug 2023)
        <div>Worked on frontend tasks and deployed portfolio websites.</div>
      </div>
      <div style={{marginBottom:8}}>
        <strong>Operations & OES</strong> — Growlatics (May 2025 - Present)
        <div>CRM/ERP order processing and team coordination with multilingual support.</div>
      </div>
      <div style={{marginTop:10}}>
        <strong>Projects</strong>
        <ul>
          <li>Personal Portfolio — built & deployed with HTML/CSS/JS.</li>
          <li>Document Summariser AI Tool — Streamlit + GPT-3.5.</li>
          <li>Architecture & Interior Design WordPress Website.</li>
        </ul>
      </div>
    </section>
  )
}