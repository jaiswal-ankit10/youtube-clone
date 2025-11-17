import React from "react";
import VideoPlayer from "../Components/VideoPlayer";
import Recommended from "../Components/Recommended";

const Video = () => {
  return (
    <div className="flex-wrap px-4 flex justify-between">
      <VideoPlayer />
      <Recommended />
    </div>
  );
};

export default Video;
