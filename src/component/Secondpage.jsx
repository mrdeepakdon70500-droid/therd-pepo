import React from "react";
import "../css/Secondpage.css";
import pasa1 from "../photo/dice_1.png";
import pasa2 from "../photo/dice_2.png";
import pasa3 from "../photo/dice_3.png";
import pasa4 from "../photo/dice_4.png";
import pasa5 from "../photo/dice_5.png";
import pasa6 from "../photo/dice_6.png";
import "../js/Secondpage.js";

const Secondpage = () => {
  return (
    <div>
      <nav>
        <div className="scorebox">
          <h1 className="score">10</h1>
          <p>Total Score</p>
        </div>

        <div>
          <p className="errorpoint error">You have not selected any number</p>
          <div className="box_secton">
            <div className="box">1</div>
            <div className="box">2</div>
            <div className="box ">3</div>
            <div className="box ">4</div>
            <div className="box">5</div>
            <div className="box">6</div>
          </div>
          <p className="select">Select Number</p>
        </div>
      </nav>

      <div className="containersecontion">
        <div className="itemcontener">
          <div className="img-pasa">
            <img src={pasa1} alt="" />
          </div>
          <p>Click on Dice to roll</p>
          <div className="buttonbox">
            <button className="resetbtn">Reset Score</button>
            <br />
            <button className="showbtn ">Show Rules</button>
          </div>
        </div>

        <div className="footer ">
          <h3>How to play dice game</h3>
          <p>
            Select any number
            <br />
            Click on dice image
            <br />
            after click on dice if selected number is equal to dice number you
            will get same point as dice
            <br />
            if you get wrong guess then 2 point will be dedcuted
          </p>
        </div>
      </div>
    </div>
  );
};



export default Secondpage;
