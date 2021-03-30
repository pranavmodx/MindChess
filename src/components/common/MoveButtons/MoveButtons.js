import React, { useState } from "react";

import "./MoveButtons.scss";

const MoveButtons = (move, formattedMove, setInputMove, highlightMove, setHighlightMove) => {
  return (
    <div className="move-button">
      <button
        name={move}
        className={`btn ${highlightMove === move ? "highlight": ""}`}
        key={move}
        onClick={(e) => {
          setInputMove(move);
          console.log(e.currentTarget.name);
          setHighlightMove(move);
        }}
      >
        {formattedMove}
      </button>
    </div>
  );
};

export default MoveButtons;
