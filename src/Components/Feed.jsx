import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { value_converter } from "../utils/utils";
import moment from "moment";

const Feed = ({ category }) => {
  const [data, setData] = useState([]);
  const apikey = import.meta.env.VITE_API_KEY;

  const fetchVideos = async () => {
    try {
      const url = `https://youtube.googleapis.com/youtube/v3/videos?part=snippet%2CcontentDetails%2Cstatistics&chart=mostPopular&maxResults=50&regionCode=US&videoCategoryId=${category}&key=${apikey}`;
      await fetch(url)
        .then((response) => response.json())
        .then((data) => setData(data.items));
    } catch (error) {
      console.log("Error fetching data", error);
    }
  };

  useEffect(() => {
    fetchVideos();
  }, [category]);
  return (
    <div className="grid grid-cols-4 gap-3">
      {data.map((item, index) => {
        return (
          <Link
            key={item.id}
            to={`/video/${item.snippet.categoryId}/${item.id}`}
            className="card cursor-pointer"
          >
            <img
              src={`${item.snippet.thumbnails.medium.url}`}
              alt=""
              className="rounded"
            />
            <h2 className="flex gap-2 mt-2 font-semibold">
              {`${item.snippet.title}`}
            </h2>
            <h3 className="text-sm font-semibold text-gray-600">
              {`${item.snippet.channelTitle}`}
            </h3>
            <p className=" text-sm text-gray-600">
              {`${value_converter(item.statistics.viewCount)}`} &bull;{" "}
              {moment(item.snippet.publishedAt).fromNow()};
            </p>
          </Link>
        );
      })}
    </div>
  );
};

export default Feed;
