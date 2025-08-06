import React from 'react'
import "../Styles/Resume.css";
function Resume() {
  return (
    <div className="resume-page">
      <h1 className='name'>Chourasia Amresh Kumar</h1>
      <p className="location">Hyderabad , Telangana</p>
      <p className="contact">
        +91 6390026929 |   chourasiaamresh@gmail.com  |
    <a href="portfolio url" target="_blank">PortFolio</a>  |
    <a href="https://www.linkedin.com/feed/?trk=guest_homepage-basic_google-one-tap-submit" target="_blank">LinkedIn</a>
      </p>

      <section>
        <h2>Objective</h2>
        <p>A dedicated computer science engineering graduate with a strong passionate about designing ,implementing and securing the website from scammers</p>
      </section>

      <section>
        <h2>Education</h2>
        <ul>
          <li><strong>B.Tech -AIML</strong>|MRUH|2024-2028|CGPA:9.32</li>
          <li><strong>Intermediate</strong>|Sri Chaitanya Junior College|2022-2024|CGPA:9.70</li>
          <li><strong>SSC</strong>|United High School|2021-2022|CGPA:9.3</li>
        </ul>
      </section>

      <section>
        <h2>Technical Skills</h2>
        <ul>
          <li><strong>Languages:</strong>C,MySQL,JavaScript</li>
          <li><strong>FrameWorks & Tech:</strong>HTML,CSS,BootStrap,React JS,</li>
          <li><strong>Tools:</strong>Git, VS Code, Canava</li>
          <li><strong>Others:</strong> DBMS,Communication,LeaderShip, TeamWork</li>
        </ul>
      </section>

      <section>
        <h2>Project 1</h2>
        <div className='project'>
          <h3>Real-Time Dental Labs Automation Software</h3>
          <p>🤐Role: Frontend Developer | Mar 2022-July 2022</p>
          <ul>
            <li>Developed a web app to manage dental business operations,
              doctors orders, and reports.
            </li>
            <li><strong>Tech Stack:</strong>
                HTML,CSS,JS,Jquery,BootStrap,Node.js,Express,Sequelize,MySQL        
                </li>
          </ul>
        </div>
      </section>

      <section>
        <h2>Project 2</h2>
        <div className='project'>
          <h3>Real-Time Surgery Labs Automation Software</h3>
          <p>🤐Role: Frontend Developer | Mar 2024-July 2025</p>
          <ul>
            <li>Developed a web app to manage Surgery  operations,
              doctors orders, and reports.
            </li>
            <li><strong>Tech Stack:</strong>
                HTML,CSS,JS,Jquery,BootStrap,Node.js,Express,Sequelize,MySQL        
                </li>
          </ul>
        </div>
      </section>

      <section>
        <h2>Research Projects</h2>
        <ul>
          <li><strong>Expense Tracker App:</strong>Gmail Integration,
                      regex processing,node.js backend,React frontend.
          </li>
        </ul>
      </section>

      <section>
        <h2>Certifications & WorkShops</h2>
        <ul>
          <li>Generative AI for Programming -MRUH WorkShop</li>
          <li>Generative AI for Programming -MRUH WorkShop</li>
          <li>Generative AI for Programming -MRUH WorkShop</li>
          <li>Generative AI for Programming -MRUH WorkShop</li>
        </ul>
      </section>

    <section>
      <h2>Extra Curricular Activities</h2>
        <ul>
          <li><strong>Placement Cell Student Coordinator:</strong>Managed For 2 years</li>
          <li><strong>Class Representative:</strong>Bribged Communication Skills</li>
        </ul>
    </section>

    </div>
  )
}

export default Resume;