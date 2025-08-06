import React ,{useEffect,useRef,useState}from 'react'
import "../Styles/Home.css";
import img from '../assets/logo.jpg'
import {Link} from "react-router-dom";
function Home() {
  const vantaRef=useRef(null);
  const [vantaEffect,setVantaEffect]=useState(null);

  useEffect(()=>{
    if(!vantaEffect && window.VANTA && window.THREE && vantaRef.current){
      const effect=window.VANTA.FOG({
          el: vantaRef.current,
          mouseControls: true,
          touchControls: true,
          gyroControls: false,
          minHeight: 200.00,
          minWidth: 200.00,
          highlightColor: 0x00b3ff,   // Bright cyan-blue highlight
          midtoneColor: 0x004cff,    // Strong medium blue midtone
          lowlightColor: 0x001f66 ,   // Deep navy blue lowlight
          blurFactor:0.6,
          zoom:1,
          speed:1,
      })

      setVantaEffect(effect);
    }
      return ()=>{
        if(vantaEffect) vantaEffect.destroy();
      };
  }, [vantaEffect]);
  
  return (
     <div ref={vantaRef} className='home-vanta'>
      <div className='home-content'>
        <div className='text-section'>
          <h1>Hello,I'm <span className='highlight'>Amresh Kumar</span></h1>
          <h2>Full Stack Developer | React Enthusiast</h2>
          <p>
            I build Responsive and interactive web Applications using modern frontend technologies.
          </p>
        <Link to="/resume" className="resume-button">View Resume</Link>
        </div>
        <div className='image-section'>
          <img src={img} alt="profile-Img"/>
        </div>
      </div>
    </div>
  )

}
export default Home



