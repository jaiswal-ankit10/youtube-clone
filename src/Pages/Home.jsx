import React, { useState } from "react";
import SideBar from "../Components/SideBar";
import Feed from "../Components/Feed";

const Home = ({ sidebar }) => {
  const [category, setCategory] = useState(0);
  return (
    <div className="flex pt-2 gap-3">
      <SideBar
        sidebar={sidebar}
        category={category}
        setCategory={setCategory}
      />
      <div className="container pr-3">
        <Feed category={category} />
      </div>
    </div>
  );
};

export default Home;
