import React from "react";
import Video from "./Video";

const HomeHeroText = () => {
  return (
    <div className="font-[font2] pt-5 mt-72 lg:mt-0 text-center">
      <div className="lg:text-[9.5vw] text-[12vw] justify-center flex items-center  uppercase lg:leading-[8vw]">L'étincelle </div>
      <div className="lg:text-[9.5vw] text-[12vw] justify-center uppercase lg:leading-[8vw] flex items-center">
        qui
        <div className="h-[7vw] w-[16vw] rounded-full -mt-3 overflow-hidden">
          <Video />
        </div>
        génère{" "}
      </div>
      <div className="lg:text-[9.5vw] text-[12vw] justify-center items-center flex uppercase lg:leading-[8vw]">la créativité</div>
    </div>
  );
};

export default HomeHeroText;
