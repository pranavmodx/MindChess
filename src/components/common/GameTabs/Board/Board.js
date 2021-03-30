import React, { useContext } from "react";

import Chessboard from "chessboardjsx";

import GameContext from "../../../../context/game/GameContext";

import { useMediaQuery } from "react-responsive";

import "./Board.scss";

const Board = () => {
  const gameContext = useContext(GameContext);

  const isBigScreen = useMediaQuery({ minWidth: 1884 });
  const isDesktop = useMediaQuery({ minWidth: 1224 });
  const isTablet = useMediaQuery({ minWidth: 768 });
  // const isPhone = useMediaQuery({ maxWidth: 500 });

  const { movesFen } = gameContext;

  return (
    <div className="board">
      <Chessboard
        position={movesFen}
        draggable={false}
        width={isBigScreen ? 600 : isDesktop ? 475 : isTablet ? 450 : 425}
      />
    </div>
  );
};

export default Board;
