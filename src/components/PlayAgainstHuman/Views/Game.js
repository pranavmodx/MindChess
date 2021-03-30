import React, { useState, useContext } from "react";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faPlay,
  faChessBoard,
  faUsersCog,
} from "@fortawesome/free-solid-svg-icons";
import { faClipboard, faComment } from "@fortawesome/free-regular-svg-icons";

import SettingsContext from "../../../context/settings/SettingsContext";
import CounterContext from "../../../context/counter/CounterContext";
import HumanGameContext from "../../../context/humanGame/HumanGameContext";
import P2PContext from "../../../context/P2P/P2PContext";

import Play from "../../../components/PlayAgainstHuman/GameTabs/Play/Play";
import MoveTable from "../../../components/common/GameTabs/MoveTable/MoveTable";
import Board from "../../../components/common/GameTabs/Board/Board";

import toast from "react-hot-toast";

import { Launcher } from "react-chat-window";

import { MAX_TIMES } from "../../../config/constants";

import "./Game.scss";

const Game = () => {
  // 0 -> Play, 1 -> Move, 2 -> Board
  const [gameTab, setGameTab] = useState(0);
  const [highlightTab, setHighlightTab] = useState(0);

  const humanGameContext = useContext(HumanGameContext);
  const { messageList, setMessageList } = humanGameContext;

  const settingsContext = useContext(SettingsContext);
  const { show, timesToShow } = settingsContext;

  const counterContext = useContext(CounterContext);
  const {
    decrementCounter,
    board: boardCounter,
    movesTable: movesTableCounter,
  } = counterContext;

  const p2pContext = useContext(P2PContext);
  const { sendChatMessage } = p2pContext;

  const _sendMessage = (text) => {
    const convertedMessage = {
      author: "them",
      type: "text",
      data: { text: text },
    };

    sendChatMessage(convertedMessage);
  };

  const _onMessageWasSent = (message) => {
    console.log(message);

    setMessageList(message);
    _sendMessage(message.data.text);
  };

  return (
    <div>
      <div className="game-tab">
        <button
          name="Play"
          className={`play-tab ${highlightTab === 0 ? "highlight" : ""}`}
          onClick={() => {
            setGameTab(0);
            setHighlightTab(0);
          }}
        >
          <FontAwesomeIcon icon={faPlay} />
          &nbsp;Play
        </button>

        <button
          name="Score Sheet"
          className={`moves-tab ${highlightTab === 1 ? "highlight" : ""}`}
          onClick={() => {
            if (show.movesTable) {
              if (movesTableCounter > 0) {
                setGameTab(1);
                setHighlightTab(1);
                if (timesToShow.movesTable !== MAX_TIMES) {
                  decrementCounter("movesTable");
                  toast.dismiss();
                  toast.success(
                    `You can view the Score Sheet only ${
                      movesTableCounter - 1
                    } more times now!`,
                    {
                      duration: 2000,
                      style: {
                        marginBottom: "60px",
                      },
                    }
                  );
                }
              } else {
                // toast - exhausted
                toast.dismiss();
                toast.error(
                  "You have exhausted the limit to view the Score Sheet.",
                  {
                    duration: 2000,
                    style: {
                      marginBottom: "60px",
                    },
                  }
                );
              }
            } else {
              // toast - disabled in settings
              toast.dismiss();
              toast.error("Viewing the Score Sheet is disabled by the Host.", {
                duration: 2000,
                style: {
                  marginBottom: "60px",
                },
              });
            }
          }}
        >
          <FontAwesomeIcon icon={faClipboard} />
          &nbsp;Score Sheet
        </button>

        <button
          name="Board"
          className={`board-tab ${highlightTab === 2 ? "highlight" : ""}`}
          onClick={() => {
            if (show.board) {
              if (boardCounter > 0) {
                setHighlightTab(2);
                setGameTab(2);
                if (timesToShow.board !== MAX_TIMES) {
                  decrementCounter("board");
                  toast(
                    `You can view the Board only ${
                      movesTableCounter - 1
                    } more times now!`,
                    {
                      duration: 2000,
                      style: {
                        marginBottom: "60px",
                      },
                    }
                  );
                }
              } else {
                // toast - exhausted
                toast.dismiss();
                toast.error("You have exhausted the limit to view the Board.", {
                  duration: 2000,
                  style: {
                    marginBottom: "60px",
                  },
                });
              }
            } else {
              // toast - disabled in settings
              toast.dismiss();
              toast.error("Viewing the Board is disabled by the Host.", {
                duration: 2000,
                style: {
                  marginBottom: "60px",
                },
              });
            }
          }}
          // disabled={!show.board}
        >
          <FontAwesomeIcon icon={faChessBoard} />
          &nbsp;Board
        </button>
      </div>

      {gameTab === 0 && (
        <div className="game-tab-content">
          <Play />
        </div>
      )}

      {gameTab === 1 && (
        <div className="game-tab-content">
          <MoveTable />
        </div>
      )}

      {gameTab === 2 && (
        <div className="game-tab-content">
          <Board />
        </div>
      )}

      <Launcher
        agentProfile={{
          teamName: "Chat",
        }}
        onMessageWasSent={_onMessageWasSent}
        messageList={messageList}
      />
    </div>
  );
};

export default Game;
