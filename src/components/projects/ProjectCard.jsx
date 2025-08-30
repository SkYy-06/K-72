import React from "react";

const ProjectCard = (props) => {
  return (
    <>
     
        <div className="group flex hover:rounded-[50px] transition all rounded:none overflow-hidden  lg:w-1/2 w-full h-full relative ">
          <img
            className="h-full w-full object-cover"
            src={props.image1}
            alt=""
          />
          <div className="opacity-0 group-hover:opacity-100 absolute flex items-center justify-center top-0 left-0 bg-black/10 h-full w-full transition-all">
            <h2 className="font-[font2] uppercase text-3xl border-2 rounded-full p-2 px-4 text-white border-white ">
              Vior le projet{" "}
            </h2>
          </div>
        </div>
        <div className="group hover:rounded-[50px] transition all rounded:none overflow-hidden  lg:w-1/2  w-full h-full relative ">
          <img
            className="h-full w-full object-cover"
            src={props.image2}
            alt=""
          />
          <div className="opacity-0 group-hover:opacity-100 absolute flex items-center justify-center top-0 left-0 bg-black/10 h-full w-full transition-all">
            <h2 className="font-[font2] uppercase text-3xl border-2 rounded-full p-2 px-4 text-white border-white ">
              Vior le projet{" "}
            </h2>
          </div>
        </div>
      
    </>
  );
};

export default ProjectCard;
