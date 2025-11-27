import React from "react";
import loddupic from "../photo/dices 1.png";
import "../css/Fastpage.css";
import {Link} from "react-router-dom";


const Fastpage = () => {
  return (
    <div className=" container">
      <div className="leftbox">
        <img src={loddupic} alt="" />
      </div>

      <div className="rightbox">
        <div className="underbox">
          <h1>DICE GAME</h1>
          <button><Link to="/Secondpage">Play Now</Link></button>
        </div>
      </div>
    </div>
  );
};

export default Fastpage;
