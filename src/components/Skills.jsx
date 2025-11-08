import React from 'react'
const skills = ['HTML/CSS/JS', 'React', 'Python', 'GenAI / Custom GPTs', 'Prompt Engineering', 'MySQL', 'WordPress', 'Git/GitHub', 'Figma', 'Canva']
export default function Skills(){
  return (
    <section className="section">
      <h2>Professional Skills</h2>
      <div className="skills-list">
        {skills.map(s => <div key={s} className="skill">{s}</div>)}
      </div>
    </section>
  )
}