import React from "react";
import ProjectCard from "../components/projects/ProjectCard";
import { useGSAP } from "@gsap/react";
import gsap , {ScrollTrigger} from "gsap/all";





const Projects = () => {

   
  const projects = [
    {
      image1:
        "https://k72.ca/uploads/caseStudies/WIDESCAPE/WS---K72.ca---Thumbnail-1920x1200.jpg",
      image2:
        "https://k72.ca/uploads/caseStudies/PJC/Thumbnails/PJC_SiteK72_Thumbnail_640x290-640x290.jpg",
    },
    {
      image1:
        "https://k72.ca/uploads/caseStudies/SHELTON/thumbnailimage_shelton-1280x960.jpg",
      image2:
        "https://k72.ca/uploads/caseStudies/BEST/BEST_site_menu_Thumbnail-1280x960.jpg",
    },
    {
      image1:
        "https://k72.ca/uploads/caseStudies/OSM/thumbnail_OSM_1280-1280x960.jpg",
      image2:
        "https://k72.ca/uploads/caseStudies/LAMAJEURE_-_Son_sur_mesure/chalaxeur-thumbnail_img-1280x960.jpg",
    },
  ];

  gsap.registerPlugin(ScrollTrigger);

  useGSAP(function () {
    gsap.from(".hero", {
      height: '100px',
      stagger:{
       amount:0.5
      },
      scrollTrigger: {
        trigger: ".lol",
        
        start: "top 100%", 
        end: "top -150%",
        scrub:true
      },
    });
  });

  return (
    <div className="lg:p-4 p-2 mb-[100vh]">
      <div className=" pt-[45vh]">
        <h2 className="font-[font2] lg:text-[9.5vw] text-7xl uppercase">Projets</h2>
      </div>
      <div className="-lg:mt-20  lol ">
        {projects.map(function (elem, idx) {
          return (
            <div key={idx} className=" hero w-full  lg:h-[700px] mb-4 lg:flex-row flex-col flex lg:gap-4  gap-2">
              <ProjectCard image1={elem.image1} image2={elem.image2} />
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Projects;
