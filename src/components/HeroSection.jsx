import React from "react";
import video1 from "../assets/video1.mp4";
import video2 from "../assets/video2.mp4";

const HeroSection = () => {
  return (
    <div className="flex flex-col items-center mt-10">
      <div className="text-4xl sm:text-6xl lg:text-7xl text-center tracking-wide">
        VirtualIR build tools{" "}
        <span className="bg-gradient-to-r from-orange-500 to-orange-800 text-transparent bg-clip-text">
          for {"  "} developers
        </span>
      </div>
      <p className="mt-20  text-center text-lg max-w-4xl text-neutral-700">
        Empower your creativity and bring your VR app ideas to life with our
        intuitive development tools. Get started today and turn your imagination
        into immersive reality!
      </p>
      <div className="flex space-x-10 items-center justify-center">
        <a
          href="#"
          className="bg-gradient-to-r from-orange-500 to-orange-800 border rounded-md my-10 py-3 px-6"
        >
          Start for free
        </a>
        <a href="#" className="border rounded-md my-10 py-3 px-6">
          Documentation
        </a>
      </div>
      <div className="flex flex-col md:flex-row space-x-0 md:space-x-10 mt-10 items-center justify-center">

        <video
          autoPlay
          loop
          muted
          className="border rounded-lg w-1/2 border-orange-700 shadow-orange-400 mx-2 my-2"
        >
          {" "}
          <source src={video1} type="video/mp4" />
        </video>
      
        <video
          autoPlay
          loop
          muted
          className="border rounded-lg w-1/2 border-orange-700 shadow-orange-400 mx-2 my-2"
        >
          {" "}
          <source src={video2} type="video/mp4" />
        </video>
      </div>
    </div>
  );
};

export default HeroSection;
