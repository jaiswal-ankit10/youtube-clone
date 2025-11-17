import React from "react";
import video from "../assets/video.mp4";
import dislike from "../assets/dislike.png";
import like from "../assets/like.png";
import save from "../assets/save.png";
import share from "../assets/share.png";
import user_profile from "../assets/user_profile.jpg";
import jack from "../assets/jack.png";

const VideoPlayer = () => {
  return (
    <div className="basis-[69%]">
      <video
        className="w-full rounded"
        src={video}
        controls
        muted
        autoPlay
      ></video>
      <h2 className="font-bold text-lg mt-2">
        Best Youtube Clone Using React Js
      </h2>
      <div className="flex justify-between items-center">
        <p className="text-sm">15k views &bull; 2 days ago</p>
        <div className="flex gap-3">
          <span className="flex items-center gap-1 cursor-pointer">
            <img src={like} alt="like" width={20} /> 125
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
        <img src={jack} alt="" className="rounded-full" width={30} />
        <div className="flex-1 ml-4 leading-4">
          <p className="font-semibold ">Ankit Jaiswal</p>
          <span className="text-[11px] text-gray-700">1M Subscribers</span>
        </div>
        <button className="bg-red-600 text-white px-3 py-1 rounded cursor-pointer">
          Subscribe
        </button>
      </div>
      <div className="desc pl-12 pt-4 text-gray-700 text-sm">
        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Tempore,
          ullam?
        </p>
        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Harum,
          reprehenderit tempore!
        </p>
        <hr className="border-0 bg-[#ccc] h-px my-2 " />
        <div className="comments">
          <p className="text-gray-800 font-semibold">130 Comments</p>
          <div className="flex items-start mt-4">
            <img
              src={user_profile}
              alt=""
              width={30}
              className="rounded-full"
            />
            <div className="flex flex-col pl-3">
              <h2 className="font-semibold">
                William Butcher
                <span className="text-[11px] pl-1">1 day ago</span>
              </h2>
              <p>
                Lorem, ipsum dolor sit amet consectetur adipisicing elit. Maxime
                illo repudiandae fugiat ea, dolor voluptatum.
              </p>
              <div className="flex items-center gap-2">
                <span className="flex cursor-pointer">
                  <img src={like} alt="" width={15} /> 12
                </span>
                <span className="cursor-pointer">
                  <img src={dislike} alt="" width={15} />
                </span>
              </div>
            </div>
          </div>
          <div className="flex items-start mt-4">
            <img
              src={user_profile}
              alt=""
              width={30}
              className="rounded-full"
            />
            <div className="flex flex-col pl-3">
              <h2 className="font-semibold">
                William Butcher
                <span className="text-[11px] pl-1">1 day ago</span>
              </h2>
              <p>
                Lorem, ipsum dolor sit amet consectetur adipisicing elit. Maxime
                illo repudiandae fugiat ea, dolor voluptatum.
              </p>
              <div className="flex items-center gap-2">
                <span className="flex cursor-pointer">
                  <img src={like} alt="" width={15} /> 12
                </span>
                <span className="cursor-pointer">
                  <img src={dislike} alt="" width={15} />
                </span>
              </div>
            </div>
          </div>
          <div className="flex items-start mt-4">
            <img
              src={user_profile}
              alt=""
              width={30}
              className="rounded-full"
            />
            <div className="flex flex-col pl-3">
              <h2 className="font-semibold">
                William Butcher
                <span className="text-[11px] pl-1">1 day ago</span>
              </h2>
              <p>
                Lorem, ipsum dolor sit amet consectetur adipisicing elit. Maxime
                illo repudiandae fugiat ea, dolor voluptatum.
              </p>
              <div className="flex items-center gap-2">
                <span className="flex cursor-pointer">
                  <img src={like} alt="" width={15} /> 12
                </span>
                <span className="cursor-pointer">
                  <img src={dislike} alt="" width={15} />
                </span>
              </div>
            </div>
          </div>
          <div className="flex items-start mt-4">
            <img
              src={user_profile}
              alt=""
              width={30}
              className="rounded-full"
            />
            <div className="flex flex-col pl-3">
              <h2 className="font-semibold">
                William Butcher
                <span className="text-[11px] pl-1">1 day ago</span>
              </h2>
              <p>
                Lorem, ipsum dolor sit amet consectetur adipisicing elit. Maxime
                illo repudiandae fugiat ea, dolor voluptatum.
              </p>
              <div className="flex items-center gap-2">
                <span className="flex cursor-pointer">
                  <img src={like} alt="" width={15} /> 12
                </span>
                <span className="cursor-pointer">
                  <img src={dislike} alt="" width={15} />
                </span>
              </div>
            </div>
          </div>
          <div className="flex items-start mt-4">
            <img
              src={user_profile}
              alt=""
              width={30}
              className="rounded-full"
            />
            <div className="flex flex-col pl-3">
              <h2 className="font-semibold">
                William Butcher
                <span className="text-[11px] pl-1">1 day ago</span>
              </h2>
              <p>
                Lorem, ipsum dolor sit amet consectetur adipisicing elit. Maxime
                illo repudiandae fugiat ea, dolor voluptatum.
              </p>
              <div className="flex items-center gap-2">
                <span className="flex cursor-pointer">
                  <img src={like} alt="" width={15} /> 12
                </span>
                <span className="cursor-pointer">
                  <img src={dislike} alt="" width={15} />
                </span>
              </div>
            </div>
          </div>
          <div className="flex items-start mt-4">
            <img
              src={user_profile}
              alt=""
              width={30}
              className="rounded-full"
            />
            <div className="flex flex-col pl-3">
              <h2 className="font-semibold">
                William Butcher
                <span className="text-[11px] pl-1">1 day ago</span>
              </h2>
              <p>
                Lorem, ipsum dolor sit amet consectetur adipisicing elit. Maxime
                illo repudiandae fugiat ea, dolor voluptatum.
              </p>
              <div className="flex items-center gap-2">
                <span className="flex cursor-pointer">
                  <img src={like} alt="" width={15} /> 12
                </span>
                <span className="cursor-pointer">
                  <img src={dislike} alt="" width={15} />
                </span>
              </div>
            </div>
          </div>
          <div className="flex items-start mt-4">
            <img
              src={user_profile}
              alt=""
              width={30}
              className="rounded-full"
            />
            <div className="flex flex-col pl-3">
              <h2 className="font-semibold">
                William Butcher
                <span className="text-[11px] pl-1">1 day ago</span>
              </h2>
              <p>
                Lorem, ipsum dolor sit amet consectetur adipisicing elit. Maxime
                illo repudiandae fugiat ea, dolor voluptatum.
              </p>
              <div className="flex items-center gap-2">
                <span className="flex cursor-pointer">
                  <img src={like} alt="" width={15} /> 12
                </span>
                <span className="cursor-pointer">
                  <img src={dislike} alt="" width={15} />
                </span>
              </div>
            </div>
          </div>
          <div className="flex items-start mt-4">
            <img
              src={user_profile}
              alt=""
              width={30}
              className="rounded-full"
            />
            <div className="flex flex-col pl-3">
              <h2 className="font-semibold">
                William Butcher
                <span className="text-[11px] pl-1">1 day ago</span>
              </h2>
              <p>
                Lorem, ipsum dolor sit amet consectetur adipisicing elit. Maxime
                illo repudiandae fugiat ea, dolor voluptatum.
              </p>
              <div className="flex items-center gap-2">
                <span className="flex cursor-pointer">
                  <img src={like} alt="" width={15} /> 12
                </span>
                <span className="cursor-pointer">
                  <img src={dislike} alt="" width={15} />
                </span>
              </div>
            </div>
          </div>
          <div className="flex items-start mt-4">
            <img
              src={user_profile}
              alt=""
              width={30}
              className="rounded-full"
            />
            <div className="flex flex-col pl-3">
              <h2 className="font-semibold">
                William Butcher
                <span className="text-[11px] pl-1">1 day ago</span>
              </h2>
              <p>
                Lorem, ipsum dolor sit amet consectetur adipisicing elit. Maxime
                illo repudiandae fugiat ea, dolor voluptatum.
              </p>
              <div className="flex items-center gap-2">
                <span className="flex cursor-pointer">
                  <img src={like} alt="" width={15} /> 12
                </span>
                <span className="cursor-pointer">
                  <img src={dislike} alt="" width={15} />
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VideoPlayer;
