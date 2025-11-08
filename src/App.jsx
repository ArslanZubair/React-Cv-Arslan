import React from 'react'
import Intro from './components/Intro'
import About from './components/About'
import Objectives from './components/Objectives'
import Skills from './components/Skills'
import Education from './components/Education'
import Experience from './components/Experience'
import Portfolio from './components/Portfolio'
import Contact from './components/Contact'

export default function App(){
  return (
    <div className="container">
      <div className="header">
        <Intro />
        <div style={{flex:1}}>
          <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
            <div style={{paddingRight:20}}>
              <h1>Arslan Zubair</h1>
              <p>Student — University of Management and Technology</p>
            </div>
          </div>
        </div>
      </div>
      <About />
      <Objectives />
      <Skills />
      <Education />
      <Experience />
      <Portfolio />
      <Contact />
    </div>
  )
}