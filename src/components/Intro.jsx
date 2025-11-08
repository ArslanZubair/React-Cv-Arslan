import React from 'react'
import profile from '../assets/profile.jpg'

export default function Intro(){
  return (
    <div style={{display:'flex',gap:16}}>
      <img className="profile-pic" src={profile} alt="Arslan Zubair"/>
      <div className="header-info">
        <h1>Arslan Zubair</h1>
        <p>Computer Science Student | Frontend Developer Intern</p>
        <p style={{color:'#666',marginTop:8}}>📞 +92 324 6606 186  •  ✉️ arslanzubair56@gmail.com</p>
        <p style={{marginTop:6}}><a href="https://www.linkedin.com/in/arslanzubair56/" target="_blank">LinkedIn</a> • <a href="https://github.com/ArslanZubair" target="_blank">GitHub</a></p>
      </div>
    </div>
  )
}