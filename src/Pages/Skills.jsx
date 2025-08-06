import React from 'react'
import "../Styles/Skills.css";
const skillsData=[
  {name:"HTML",Percentage:89},
  {name:"JavaScript",Percentage:80},
  {name:"java",Percentage:5},
  {name:"CSS",Percentage:70},
  {name:"C++",Percentage:80},
  {name:"BootStrap",Percentage:60},
  {name:"Python",Percentage:95},
  {name:"C Programing",Percentage:20},
  {name:"Canva",Percentage:95},

]
function Skills() {
  return (
    <div className='skills-container'>
      <h2 className='skills-title'>My Skills</h2>
      <p className='skills-intro'>
        Below are the technologies and tools I'm Proficient in,
        along with an estimate of my confidence in each.
      </p>
      <div className='skills-list'>
        {skillsData.map((skills,index)=> (
          <div className='skill-item' key={index}>
            <div className='skill-header'>
              <span>{skills.name}</span>
              <span>{skills.Percentage}%</span>
              </div>
          <div className='skill-bar'>
            <div className='skill-fill'
            style={{width:`${skills.Percentage}%`}}>
            </div>
            </div>
            </div>
        ))}
      </div>

    </div>
  )
}

export default Skills