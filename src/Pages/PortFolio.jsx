import React ,{useState} from 'react'
import "../Styles/PortFolio.css";
import project1 from "../assets/project1.png";
import project2 from "../assets/project2.jpeg";
import project3 from "../assets/project3.png";
import project4 from "../assets/project4.png";
import project5 from "../assets/project5.png";
import project6 from "../assets/project6.png";

const projects=[
  {id:1,title:"Online SmartFitness Store",image:project1,category:"Fitness Store"},
  {id:2,title:"Resume Generator",image:project2,category:"Resume Maker"},
  {id:3,title:"Online Grocery Mart",image:project3,category:"Grocery Mart"},
  {id:4,title:"Simple Calculator",image:project4,category:"A Perfect calculator for Simple Calculations"},
  {id:5,title:"ID Card Generator",image:project5,category:"An extremly modified ID card generator"},
  {id:6,title:"Our Tube ",image:project6,category:"Next Generation Videos Uploading Platform"},
];

const categories=["All","Fitness Store","Resume Maker","Grocery Mart",];

function PortFolio() {
  const [activeCategory,setActiveCategory]=useState("All");

  const filteredProjects=activeCategory==="All"? projects
        :projects.filter((project)=>project.category===activeCategory);

  return (
    <div className='portfolio-page'>
      <h2 className='portfolio-heading'>My PortFolio</h2>
      <p className='portfolio-subheading'>
        Explore some of the projects I've been working  on. Each one Reflects creativity,
        problem-solving and practical applications of technical and coding skills.
      </p>
      <div className="portfolio-filters">
        {categories.map((category)=>(
     <button key={category} className={`filter-btn ${activeCategory===category ?
            "active":""}` }
              onClick={()=>setActiveCategory(category)}>{category}</button>

        ))} </div>

  <div className='portfolio-grid'>
    {filteredProjects.map((project)=>(
      <div className='project-card' key={project.id}>
        <img src={project.image} alt={project.title}/>
        <div className='project-info'>
          <h4>{project.title}</h4>
          <span>{project.category}</span>
        </div>
      </div>
    ))}
  </div>
    </div>
  )
}

export default PortFolio