import React, { useState, useContext } from "react";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowLeft,
  faCheck,
  faPercentage,
  faTimes,
  faUndo,
} from "@fortawesome/free-solid-svg-icons";

import P2PContext from "../../../../context/P2P/P2PContext";
import GameContext from "../../../../context/game/GameContext";
import HumanGameContext from "../../../../context/humanGame/HumanGameContext";
import SettingsContext from "../../../../context/settings/SettingsContext";
import CounterContext from "../../../../context/counter/CounterContext";

import { MAX_NOTATION_LENGTH, MAX_TIMES } from "../../../../config/constants";
import { SIGNAL_TYPES } from "../../../../hooks/types";
import { formatMove } from "../../../../helper/FormatMove";

import GameStatus from "./GameStatus/GameStatus";
import MoveButtons from "../../../common/MoveButtons/MoveButtons";

import "./Play.scss";
import {
  faClipboard,
  faCopy,
  faEye,
  faHandshake,
} from "@fortawesome/free-regular-svg-icons";
import toast from "react-hot-toast";

import { CopyToClipboard } from "react-copy-to-clipboard";

const Play = () => {
  const gameContext = useContext(GameContext);
  const {
    chessClient,
    setChessClient,
    myTurn,
    setMovesPgn,
    setMovesFen,
    setMyTurn,
    setStartGame,
    resetGameState,
  } = gameContext;

  const humanGameContext = useContext(HumanGameContext);
  const {
    gameStatus,
    oppUsername,
    setGameStatus,
    offerRematch,
    offerDraw,
    requestTakeback,
    setOfferRematch,
    setOfferDraw,
    setRequestTakeback,
    resetHumanGameState,
  } = humanGameContext;

  const settingsContext = useContext(SettingsContext);
  const {
    colour: playerColour,
    enterByKeyboard,
    show,
    timesToShow,
    allow,
    timesAllowed,
    illegalMoveLoss,
  } = settingsContext;

  const {
    mate: showIfMate,
    checks: showIfCheck,
    captures: showIfCapture,
  } = show;

  const p2pContext = useContext(P2PContext);
  const { sendSignal, sendGameStatus, sendMove, sendChessClient } = p2pContext;

  const counterContext = useContext(CounterContext);
  const { setCounter, decrementCounter } = counterContext;

  const [inputMove, setInputMove] = useState("");
  const [toggleShowLegalMoves, setToggleShowLegalMoves] = useState(false);

  const [highlightMove, setHighlightMove] = useState("");

  const gameIsOver =
    gameStatus.main !== "New Game" && gameStatus.main !== "Active Game";

  const handleGameStatus = () => {
    const { main, reason } = chessClient.getStatus();

    // Moving also declines any draw or takeback offer still pending
    let newStatus = {
      ...gameStatus,
      main,
      reason,
      drawOffered: false,
      takebackRequested: false,
    };

    // "White Won" -> "White", "Draw" -> "Draw"
    if (main !== "New Game" && main !== "Active Game")
      newStatus.winner = main.split(" ")[0];

    setGameStatus(newStatus);
    sendGameStatus(newStatus);
  };

  const handleIllegalMove = () => {
    if (illegalMoveLoss || counterContext.illegalMoves <= 0) {
      let newStatus = { ...gameStatus };

      newStatus.main = "Game Over";

      if (playerColour === "White") newStatus.winner = "Black";
      else newStatus.winner = "White";

      newStatus.reason = `Limit for Illegal Moves exceeded by ${playerColour}`;

      setGameStatus(newStatus);
      sendSignal(SIGNAL_TYPES.ILLEGAL_MOVE_LOST);
      sendGameStatus(newStatus);
    } else {
      if (timesAllowed.illegalMoves !== MAX_TIMES) {
        toast.dismiss();
        toast.error(
          `You are exempted from making only ${
            counterContext.illegalMoves - 1
          } more illegal moves. Please be careful to avoid Illegal Move Loss.`,
          {
            duration: 2000,
            style: {
              marginBottom: "60px",
            },
          }
        );
        decrementCounter("illegalMoves");
      } else {
        toast.dismiss();
        toast.error(`Please make a valid move using Standard Chess Notation.`, {
          duration: 2000,
          style: {
            marginBottom: "60px",
          },
        });
      }
    }
  };

  const handleInputMoveSubmit = () => {
    if (inputMove.length <= MAX_NOTATION_LENGTH) {
      if (chessClient.isValidMove(inputMove)) {
        chessClient.move(inputMove);

        setMovesPgn(chessClient.getPgn());
        setMovesFen(chessClient.getFen());

        sendMove(inputMove);

        handleGameStatus();

        setMyTurn(false);

        setToggleShowLegalMoves(false);

        // Tell the opponent only if they actually made an offer
        if (gameStatus.drawOffered && !offerDraw)
          sendSignal(SIGNAL_TYPES.DRAW_OFFER_DECLINED);
        if (gameStatus.takebackRequested && !requestTakeback)
          sendSignal(SIGNAL_TYPES.TAKEBACK_REQUEST_DECLINED);

        // sendMove(chessClient);
      } else handleIllegalMove();
    }

    setInputMove(""); // clear move
  };

  const handleOfferRematch = () => {
    setOfferRematch(true);

    let newStatus = { ...gameStatus };
    newStatus.rematchOffered = true;

    setGameStatus(newStatus);

    sendSignal(SIGNAL_TYPES.OFFER_REMATCH);
    sendGameStatus(newStatus);
  };

  const handleOfferDraw = () => {
    setOfferDraw(true);

    let newStatus = { ...gameStatus };
    newStatus.drawOffered = true;

    setGameStatus(newStatus);

    sendSignal(SIGNAL_TYPES.OFFER_DRAW);
    sendGameStatus(newStatus);
  };

  const handleRequestTakeback = (e) => {
    setRequestTakeback(true);

    decrementCounter("takebacks");

    let newStatus = { ...gameStatus };
    newStatus.takebackRequested = true;

    setGameStatus(newStatus);

    sendSignal(SIGNAL_TYPES.REQUEST_TAKEBACK);
    sendGameStatus(newStatus);
  };

  const handleResignation = () => {
    let newStatus = { ...gameStatus };

    if (playerColour === "White") {
      newStatus.main = "Game Over";
      newStatus.winner = "Black";
    } else {
      newStatus.main = "Game Over";
      newStatus.winner = "White";
    }
    newStatus.reason = "Resignation";

    setGameStatus(newStatus);

    sendSignal(SIGNAL_TYPES.RESIGN);
    sendGameStatus(newStatus);
  };

  const handleOfferRematchResponse = (e) => {
    let newStatus = { ...gameStatus };
    newStatus.rematchOffered = false;

    if (e.currentTarget.name === "Accept") {
      sendSignal(SIGNAL_TYPES.REMATCH_OFFER_ACCEPTED);
      resetHumanGameState();
      resetGameState();
      chessClient.reset();
    } else {
      sendSignal(SIGNAL_TYPES.REMATCH_OFFER_DECLINED);
      sendGameStatus(newStatus);
      setGameStatus(newStatus);
    }
  };

  const handleOfferDrawResponse = (e) => {
    let newStatus = { ...gameStatus };
    newStatus.drawOffered = false;

    if (e.currentTarget.name === "Accept") {
      newStatus.main = "Game Drawn";
      newStatus.reason = "Agreement";
      newStatus.winner = "Draw";

      sendSignal(SIGNAL_TYPES.DRAW_OFFER_ACCEPTED);
    } else sendSignal(SIGNAL_TYPES.DRAW_OFFER_DECLINED);

    setGameStatus(newStatus);
    sendGameStatus(newStatus);
  };

  const handleTakebackResponse = (e) => {
    let newStatus = { ...gameStatus };
    newStatus.takebackRequested = false;

    if (e.currentTarget.name === "Accept") {
      chessClient.undoMove();
      setMovesPgn(chessClient.getPgn());
      setMovesFen(chessClient.getFen());

      sendSignal(SIGNAL_TYPES.TAKEBACK_REQUEST_ACCEPTED);
      setMyTurn(false);
    } else sendSignal(SIGNAL_TYPES.TAKEBACK_REQUEST_DECLINED);

    setGameStatus(newStatus);
    sendGameStatus(newStatus);
  };

  return (
    <div className="play">
      <GameStatus />

      {gameStatus.rematchOffered && !offerRematch && (
        <div className="flex offer">
          <span className="status-main">{oppUsername} offers a rematch</span>
          <button
            title="Accept"
            className="btn status-main"
            name="Accept"
            onClick={handleOfferRematchResponse}
          >
            <FontAwesomeIcon name="Accept" icon={faCheck} />
          </button>
          <button
            title="Decline"
            className="btn status-main"
            name="Decline"
            onClick={handleOfferRematchResponse}
          >
            <FontAwesomeIcon name="Decline" icon={faTimes} />
          </button>
        </div>
      )}

      {gameStatus.drawOffered && !offerDraw && (
        <div className="flex offer">
          <span className="status-main">{oppUsername} offers a draw</span>
          <button
            title="Accept"
            className="btn status-main"
            name="Accept"
            onClick={handleOfferDrawResponse}
          >
            <FontAwesomeIcon name="Accept" icon={faCheck} />
          </button>
          <button
            title="Decline"
            name="Decline"
            className="btn status-main"
            onClick={handleOfferDrawResponse}
          >
            <FontAwesomeIcon name="Decline" icon={faTimes} />
          </button>
        </div>
      )}

      {gameStatus.takebackRequested && !requestTakeback && (
        <div className="flex offer">
          <span className="status-main">{oppUsername} requests a takeback</span>
          <button
            title="Accept"
            className="btn status-main"
            name="Accept"
            onClick={handleTakebackResponse}
          >
            <FontAwesomeIcon name="Accept" icon={faCheck} />
          </button>
          <button
            title="Decline"
            name="Decline"
            className="btn status-main"
            onClick={handleTakebackResponse}
          >
            <FontAwesomeIcon name="Decline" icon={faTimes} />
          </button>
        </div>
      )}

      {enterByKeyboard && (
        <div className="container-input">
          <input
            type="text"
            name="move-input"
            value={inputMove}
            placeholder="Enter your move"
            className="move-input"
            onChange={(e) => setInputMove(e.target.value)}
            disabled={!myTurn || gameIsOver}
          />

          <>
            <button
              title="View Legal Moves"
              className="btn btn-w3"
              disabled={!myTurn}
              onClick={() => {
                if (show.legalMoves) {
                  if (!toggleShowLegalMoves) {
                    if (counterContext.legalMoves !== MAX_TIMES) {
                      decrementCounter("legalMoves");
                      toast.dismiss();
                      toast.success(
                        `You can view the Legal Moves only ${
                          counterContext.legalMoves - 1
                        } more times now!`,
                        {
                          duration: 2000,
                          style: {
                            marginBottom: "60px",
                          },
                        }
                      );
                    }
                  }

                  setToggleShowLegalMoves(
                    (toggleShowLegalMoves) => !toggleShowLegalMoves
                  );
                } else {
                  toast.dismiss();
                  toast.error(
                    `Viewing the Legal Moves is disabled by the Host`,
                    {
                      duration: 2000,
                      style: {
                        marginBottom: "60px",
                      },
                    }
                  );
                }
              }}
            >
              <FontAwesomeIcon icon={faEye} />
            </button>
          </>

          <div className="submit">
            <button
              className="btn"
              onClick={handleInputMoveSubmit}
              disabled={!myTurn || gameIsOver}
            >
              Submit
            </button>
          </div>
        </div>
      )}

      {(!enterByKeyboard || toggleShowLegalMoves) && myTurn && !gameIsOver && (
        <div className="moves-grid">
          {chessClient
            .getLegalMoves()
            .map((move) =>
              MoveButtons(
                move,
                formatMove(move, showIfMate, showIfCheck, showIfCapture),
                setInputMove,
                highlightMove,
                setHighlightMove
              )
            )}
        </div>
      )}

      {!enterByKeyboard && (
        <div className="submit">
          <button
            className="btn"
            onClick={handleInputMoveSubmit}
            disabled={!myTurn || gameIsOver}
          >
            Submit
          </button>
        </div>
      )}

      <div className="play-buttons">
        <button
          className="btn"
          onClick={handleOfferDraw}
          disabled={
            !myTurn || offerDraw || gameStatus.drawOffered || gameIsOver
          }
          title="Offer a Draw"
        >
          <FontAwesomeIcon icon={faPercentage} />
          &nbsp;
        </button>

        <button
          className="btn"
          onClick={handleRequestTakeback}
          disabled={
            gameIsOver ||
            chessClient.gameHistory().length === 0 ||
            myTurn ||
            requestTakeback ||
            gameStatus.takebackRequested ||
            counterContext.takeback <= 0
          }
          title="Propose a Takeback"
        >
          <FontAwesomeIcon icon={faArrowLeft} />
          &nbsp;
        </button>
        <button
          className="btn"
          onClick={handleResignation}
          disabled={gameIsOver}
          title="Resign"
        >
          <FontAwesomeIcon icon={faHandshake} />
          &nbsp;
        </button>

        <button
          className="btn"
          onClick={handleOfferRematch}
          disabled={!gameIsOver || offerRematch || gameStatus.rematchOffered}
          title="Offer a Rematch"
        >
          <FontAwesomeIcon icon={faUndo} />
          &nbsp;
        </button>
      </div>

      {gameIsOver && (
        <div className="export-pgn">
          <CopyToClipboard
            text={chessClient.getPgn()}
            onCopy={() => {
              toast.dismiss();
              toast.success("Game PGN has been copied to the clipboard.", {
                duration: 2000,
                style: {
                  marginBottom: "60px",
                },
              });
            }}
          >
            <button title="Copy Game PGN" className="btn-lg">
              <FontAwesomeIcon icon={faCopy} />
            </button>
          </CopyToClipboard>
        </div>
      )}
    </div>
  );
};

export default Play;
