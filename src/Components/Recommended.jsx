import React, { useEffect, useState } from "react";
import thumbnail1 from "../assets/thumbnail1.png";
import thumbnail2 from "../assets/thumbnail2.png";
import thumbnail3 from "../assets/thumbnail3.png";
import thumbnail4 from "../assets/thumbnail4.png";
import thumbnail5 from "../assets/thumbnail5.png";
import thumbnail6 from "../assets/thumbnail6.png";
import thumbnail7 from "../assets/thumbnail7.png";
import thumbnail8 from "../assets/thumbnail8.png";
import { value_converter } from "../utils/utils";
import { Link } from "react-router-dom";

const Recommended = ({ categoryId }) => {
  const [apiData, setApiData] = useState([]);
  const apikey = import.meta.env.VITE_API_KEY;
  const fetchRecommended = async () => {
    try {
      const recommended_url = `https://youtube.googleapis.com/youtube/v3/videos?part=snippet%2CcontentDetails%2Cstatistics&chart=mostPopular&maxResults=${50}&regionCode=US&videoCategoryId=${categoryId}&key=${apikey}`;
      await fetch(recommended_url)
        .then((response) => response.json())
        .then((data) => setApiData(data.items));
    } catch (error) {
      console.log("Error fetching data", error);
    }
  };
  useEffect(() => {
    fetchRecommended();
  }, [categoryId]);
  return (
    <div className="basis-[30%]">
      {apiData.map((item, index) => {
        return (
          <Link
            to={`/video/${item.snippet.categoryId}/${item.id}`}
            key={index}
            className="flex gap-2 mb-4 cursor-pointer"
          >
            <img
              src={item.snippet.thumbnails.medium.url}
              alt=""
              className="w-[40%] rounded"
            />
            <div>
              <h4 className="font-semibold">{item.snippet.title}</h4>
              <p className="text-gray-600 font-sans">
                {item.snippet.channelTitle}
              </p>
              <p className="text-gray-600 font-sans text-sm">
                {value_converter(item.statistics.viewCount)} views
              </p>
            </div>
          </Link>
        );
      })}
    </div>
  );
};

export default Recommended;
