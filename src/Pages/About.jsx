import React from 'react'
import "../Styles/About.css";
import img from "../assets/logo.jpg";
function About() {
  return (
    <div className='about-wrapper'>
      <h1 className='section-title'>About Me</h1>
      <p className='section-intro'>
        Hey there! I’m a full stack developer with a passion for creating clean, user-friendly interfaces.
        I’ve got hands-on experience with HTML, CSS, JavaScript, Bootstrap and ReactJS.
        Recently, I worked on real-time projects based on Online Smartfitness Store, which helped me sharpen my skills
        in developing practical solutions for real-world challenges.
      </p>
      <div className='about-main'>
        <div className='about-left'>
            <img src={img} alt="Profile Img"/>
        </div>
        <div className="about-right">
          <h3>Full Stack Developer</h3>
          <p className="intro-text">
            Hi, I’m Venkatesh Ganisetti, a passionate Full stack Developer currently pursuing my B.Tech in Computer Science and
              Engineering, set to graduate in 2022. With a strong foundation in HTML, CSS, JavaScript, Bootstrap, and ReactJS, I thrive on
              creating, engaging and user-friendly interfaces.
          </p>
          <div className='info-grid'>
            <div className='info-items'>
              <strong>Date of Birth :</strong>25/12/2006 </div>
        
          <div className='info-items'>
              <strong>Website :</strong>None </div>
          
          <div className='info-items'>
              <strong>Phone No :</strong>6390026929</div>
          

          <div className='info-items'>
              <strong>Email :</strong>example123@gmail.com </div>

          <div className='info-items'>
              <strong>City :</strong>Hyderabad </div>
          
          <div className='info-items'>
              <strong>Age :</strong>18</div>
            
          <div className='info-items'>
              <strong>Degree :</strong>B.Tech(Pursuing)</div>
          
          <div className='info-items'>
              <strong>Ready to Work :</strong>Yes </div>
        </div>
      </div>
        <p className='final-text'>
          I’ve worked on real-time projects including dental lab automation, which honed my ability to develop
            practical solutions and enhance user experience. I’m always eager to learn and explore new technologies to improve my skills further.

        </p>
    </div>
    </div>
    
  )
}

export default About;