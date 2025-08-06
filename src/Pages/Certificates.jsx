import React from 'react'
import "../Styles/Certificates.css";
import cert1 from "../assets/project1.png";
import cert2 from "../assets/project4.png";
import cert3 from "../assets/project5.png";
import cert4 from "../assets/project6.png";

const certificateData=[
  {id:1,title:"xxxxxxxxxxx",image:cert3},
  {id:2,title:"xxxxxxxxxxx",image:cert2},
  {id:3,title:"xxxxxxxxxxx",image:cert4},
  {id:4,title:"xxxxxxxxxxx",image:cert1},
];

function Certificates() {
  return (
    <div className='certificates-container'>
      <h2 className='certificates-title'>My Certificates</h2>
      <p className='certificates-subject'>
        Here are some of the certificates I've earned through Workshops , online courses, and hands-on trainings.
      </p><br/>

  <div className='certificates-grid'>
    {certificateData.map((cert)=>(
      <div key={cert.id} className='certificate-card'>
        <img src={cert.image} alt={cert.title}/>
        <h4>{cert.title}</h4>
    </div>))}
  </div>
    </div>
  );
};

export default Certificates