import React from "react";

const SideBar = ({ sidebar, category, setCategory }) => {
  return (
    <div
      className={`sticky top-20 self-start h-[calc(100vh-5rem)] overflow-auto transition-all duration-300 ${
        sidebar ? "w-60 px-8" : "w-[5%] pl-6"
      }`}
    >
      <div className="shortcut-icons pt-2 mb-5">
        <div className="flex flex-col gap-3">
          <div
            className={`flex gap-4 ${category === 0 ? "active" : ""} `}
            onClick={() => setCategory(0)}
          >
            <img src="./home.png" alt="" width={20} />
            <p
              className={`transition-all duration-300 ${
                sidebar ? "block" : "hidden"
              } `}
            >
              Home
            </p>
          </div>
          <div
            className={`flex gap-4 items-center ${
              category === 20 ? "active" : ""
            } `}
            onClick={() => setCategory(20)}
          >
            <img src="./game_icon.png" alt="" width={20} />
            <p
              className={`transition-all duration-300 ${
                sidebar ? "block" : "hidden"
              }`}
            >
              Gaming
            </p>
          </div>
          <div
            className={`flex gap-4 items-center ${
              category === 2 ? "active" : ""
            } `}
            onClick={() => setCategory(2)}
          >
            <img src="./automobiles.png" alt="" width={20} />
            <p
              className={`transition-all duration-300 ${
                sidebar ? "block" : "hidden"
              }`}
            >
              Automobiles
            </p>
          </div>
          <div
            className={`flex gap-4 items-center ${
              category === 17 ? "active" : ""
            } `}
            onClick={() => setCategory(17)}
          >
            <img src="./sports.png" alt="" width={20} />
            <p
              className={`transition-all duration-300 ${
                sidebar ? "block" : "hidden"
              }`}
            >
              Sports
            </p>
          </div>
          <div
            className={`flex gap-4 items-center ${
              category === 24 ? "active" : ""
            } `}
            onClick={() => setCategory(24)}
          >
            <img src="./entertainment.png" alt="" width={20} />
            <p
              className={`transition-all duration-300 ${
                sidebar ? "block" : "hidden"
              }`}
            >
              Entertainment
            </p>
          </div>
          <div
            className={`flex gap-4 items-center ${
              category === 28 ? "active" : ""
            } `}
            onClick={() => setCategory(28)}
          >
            <img src="./tech.png" alt="" width={20} />
            <p
              className={`transition-all duration-300 ${
                sidebar ? "block" : "hidden"
              }`}
            >
              Technology
            </p>
          </div>
          <div
            className={`flex gap-4 items-center ${
              category === 10 ? "active" : ""
            } `}
            onClick={() => setCategory(10)}
          >
            <img src="./music.png" alt="" width={20} />
            <p
              className={`transition-all duration-300 ${
                sidebar ? "block" : "hidden"
              }`}
            >
              Music
            </p>
          </div>
          <div
            className={`flex gap-4 items-center ${
              category === 22 ? "active" : ""
            } `}
            onClick={() => setCategory(22)}
          >
            <img src="./blogs.png" alt="" width={20} />
            <p
              className={`transition-all duration-300 ${
                sidebar ? "block" : "hidden"
              }`}
            >
              Blogs
            </p>
          </div>
          <div
            className={`flex gap-4 items-center ${
              category === 25 ? "active" : ""
            } `}
            onClick={() => setCategory(25)}
          >
            <img src="./news.png" alt="" width={20} />
            <p
              className={`transition-all duration-300 ${
                sidebar ? "block" : "hidden"
              }`}
            >
              News
            </p>
          </div>
        </div>
      </div>
      <hr className="border border-gray-200" />
      <div className="mt-5 flex flex-col gap-3">
        <h2
          className={`transition-all duration-300 ${
            sidebar ? "block" : "hidden"
          }`}
        >
          Subscribed
        </h2>
        <div className="flex gap-4 items-center">
          <img src="./jack.png" alt="" width={30} className="rounded-full" />
          <p
            className={`transition-all duration-300 ${
              sidebar ? "block" : "hidden"
            }`}
          >
            MrBeast
          </p>
        </div>
        <div className="flex gap-4 items-center">
          <img src="./simon.png" alt="" width={30} className="rounded-full" />
          <p
            className={`transition-all duration-300 ${
              sidebar ? "block" : "hidden"
            }`}
          >
            MrBeast
          </p>
        </div>
        <div className="flex gap-4 items-center">
          <img src="./gerard.png" alt="" width={30} className="rounded-full" />
          <p
            className={`transition-all duration-300 ${
              sidebar ? "block" : "hidden"
            }`}
          >
            MrBeast
          </p>
        </div>
        <div className="flex gap-4 items-center">
          <img src="./megan.png" alt="" width={30} className="rounded-full" />
          <p
            className={`transition-all duration-300 ${
              sidebar ? "block" : "hidden"
            }`}
          >
            MrBeast
          </p>
        </div>
        <div className="flex gap-4 items-center">
          <img src="./tom.png" alt="" width={30} className="rounded-full" />
          <p
            className={`transition-all duration-300 ${
              sidebar ? "block" : "hidden"
            }`}
          >
            MrBeast
          </p>
        </div>
      </div>
    </div>
  );
};

export default SideBar;
