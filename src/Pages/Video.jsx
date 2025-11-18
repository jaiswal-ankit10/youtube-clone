import React from "react";
import VideoPlayer from "../Components/VideoPlayer";
import Recommended from "../Components/Recommended";
import { useParams } from "react-router-dom";

const Video = () => {
  const { videoId, categoryId } = useParams();
  return (
    <div className="flex-wrap px-4 flex justify-between">
      <VideoPlayer videoId={videoId} />
      <Recommended categoryId={categoryId} />
    </div>
  );
};

export default Video;
