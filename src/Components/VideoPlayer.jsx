import React, { useEffect, useState } from "react";
import video from "../assets/video.mp4";
import dislike from "../assets/dislike.png";
import like from "../assets/like.png";
import save from "../assets/save.png";
import share from "../assets/share.png";
import user_profile from "../assets/user_profile.jpg";
import jack from "../assets/jack.png";
import { value_converter } from "../utils/utils";
import moment from "moment";
import { data } from "react-router-dom";

const VideoPlayer = ({ videoId }) => {
  const [apiData, setApiData] = useState(null);
  const [channelData, setChannelData] = useState(null);
  const [commentData, setCommentData] = useState([]);
  const apikey = import.meta.env.VITE_API_KEY;

  const fetchVideo = async () => {
    try {
      const url = `https://youtube.googleapis.com/youtube/v3/videos?part=snippet%2CcontentDetails%2Cstatistics&id=${videoId}&key=${apikey}`;
      await fetch(url)
        .then((response) => response.json())
        .then((data) => setApiData(data.items[0]));
    } catch (error) {
      console.log("Error fetching data", error);
    }
  };
  const fetchChannelDetail = async () => {
    try {
      const video_url = `https://youtube.googleapis.com/youtube/v3/channels?part=snippet%2CcontentDetails%2Cstatistics&id=${
        apiData ? apiData.snippet.channelId : null
      }&key=${apikey}`;
      await fetch(video_url)
        .then((res) => res.json())
        .then((data) => setChannelData(data.items[0]));

      const comment_url = `https://youtube.googleapis.com/youtube/v3/commentThreads?part=snippet%2Creplies&videoId=${videoId}&key=${apikey}`;
      await fetch(comment_url)
        .then((res) => res.json())
        .then((data) => setCommentData(data.items));
    } catch (error) {
      console.log("Error fetching data", error);
    }
  };

  useEffect(() => {
    fetchVideo();
  }, [videoId]);
  useEffect(() => {
    fetchChannelDetail();
  }, [apiData]);
  return (
    <div className="basis-[69%]">
      <iframe
        className="w-full"
        width="1344"
        height="756"
        src={`https://www.youtube.com/embed/${videoId}?autoplay=1`}
        frameborder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        referrerpolicy="strict-origin-when-cross-origin"
        allowfullscreen
      ></iframe>
      <h2 className="font-bold text-lg mt-2">
        {apiData ? apiData.snippet.title : "Title Here"}
      </h2>
      <div className="flex justify-between items-center">
        <p className="text-sm">
          {`${value_converter(apiData ? apiData.statistics.viewCount : "")} `}
          &bull; &nbsp;
          {moment(apiData ? apiData.snippet.publishedAt : "").fromNow()}
        </p>
        <div className="flex gap-3">
          <span className="flex items-center gap-1 cursor-pointer">
            <img src={like} alt="like" width={20} />{" "}
            {`${value_converter(apiData ? apiData.statistics.likeCount : "")} `}
          </span>
          <span className="flex items-center gap-1 cursor-pointer">
            <img src={dislike} alt="like" width={20} /> 2
          </span>
          <span className="flex items-center gap-1 cursor-pointer">
            <img src={share} alt="like" width={20} /> Share
          </span>
          <span className="flex items-center gap-1 cursor-pointer">
            <img src={save} alt="like" width={20} /> Save
          </span>
        </div>
      </div>
      <hr className="border-0 bg-[#ccc] h-px my-2 " />
      <div className="channel flex items-center mt-4">
        <img
          src={channelData ? channelData.snippet.thumbnails.default.url : null}
          alt=""
          className="rounded-full"
          width={30}
        />
        <div className="flex-1 ml-4 leading-4">
          <p className="font-semibold ">
            {apiData ? apiData.snippet.channelTitle : ""}
          </p>
          <span className="text-[11px] text-gray-700">1M Subscribers</span>
        </div>
        <button className="bg-red-600 text-white px-3 py-1 rounded cursor-pointer">
          Subscribe
        </button>
      </div>
      <div className="desc pl-12 pt-4 text-gray-700 text-sm">
        <p>{apiData ? apiData.snippet.description : ""}</p>
        <hr className="border-0 bg-[#ccc] h-px my-2 " />
        <div className="comments">
          <p className="text-gray-800 font-semibold">
            {`${value_converter(
              apiData ? apiData.statistics.commentCount : ""
            )} `}
            Comments
          </p>

          {commentData.map((item, index) => {
            return (
              <div key={index} className="flex items-start mt-4">
                <img
                  src={
                    item.snippet.topLevelComment.snippet.authorProfileImageUrl
                  }
                  alt=""
                  width={30}
                  className="rounded-full"
                />
                <div className="flex flex-col pl-3">
                  <h2 className="font-semibold">
                    {item.snippet.topLevelComment.snippet.authorDisplayName}
                    <span className="text-[11px] pl-1">1 day ago</span>
                  </h2>
                  <p>{item.snippet.topLevelComment.snippet.textDisplay}</p>
                  <div className="flex items-center gap-2">
                    <span className="flex cursor-pointer">
                      <img src={like} alt="" width={15} />{" "}
                      {item.snippet.topLevelComment.snippet.likeCount}
                    </span>
                    <span className="cursor-pointer">
                      <img src={dislike} alt="" width={15} />
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default VideoPlayer;
