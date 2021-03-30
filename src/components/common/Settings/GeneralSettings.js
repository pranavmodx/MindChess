import React, { useContext } from "react";

import SettingsContext from "../../../context/settings/SettingsContext";

import ToggleSwitch from "../ToggleSwitch/ToggleSwitch";

import "./GeneralSettings.scss";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faInfoCircle } from "@fortawesome/free-solid-svg-icons";

import infoIcon from "../../../assets/information.png";

import ReactTooltip from "react-tooltip";

const GeneralSettings = ({ disabled }) => {
  const settingsContext = useContext(SettingsContext);

  const {
    enterByKeyboard,
    show,
    allow,
    colour,
    setSettings: {
      setColour,
      setEnterByKeyboard,
      setShow,
      setAllow,
      setTimesToShow,
      setTimesAllowed,
      setIllegalMoveLoss,
    },
    illegalMoveLoss,
  } = settingsContext;

  const numOfTimes = [1, 3, 5, 7, Infinity];

  return (
    <div className="gen-settings">
      <table className="settings-table">
        <tbody>
          <tr className="settings-item">
            <td className="settings-attr">
              <h3 className="text">Colour</h3>
            </td>
            <td className="settings-value">
              <div className="btn-group">
                <button
                  className={`btn ${colour === "White" ? "highlight" : ""}`}
                  onClick={() => setColour("White")}
                  disabled={disabled}
                >
                  <h3 className="text">White</h3>
                </button>
                <button
                  className={`btn ${colour === "Black" ? "highlight" : ""}`}
                  onClick={() => setColour("Black")}
                  disabled={disabled}
                >
                  <h3 className="text">Black</h3>
                </button>
              </div>
            </td>
          </tr>

          <ReactTooltip
            className="tooltip"
            textColor="black"
            type="success"
            effect="solid"
            place="right"
            multiline={true}
          />

          <tr className="settings-item">
            <td className="settings-attr flex-row">
              <h3 className="text">Make Moves via Keyboard</h3>
              &nbsp; &nbsp;{" "}
              <img
                src={infoIcon}
                data-tip={`
                Make moves as text via keyboard using Standard Chess Notation (eg. e4, Nf6).
                If disabled, you'll be shown all the legal moves in your
                turn which can be clicked to make your move.`}
              ></img>
            </td>
            <td className="settings-attr">
              <ToggleSwitch
                name="enterByKeyboard"
                id="enterByKeyboard"
                small={true}
                currentValue={enterByKeyboard}
                onChange={() => {
                  if (enterByKeyboard && !show.legalMoves)
                    setShow("legalMoves");
                  setEnterByKeyboard();
                }}
                disabled={disabled}
              />
            </td>
          </tr>

          <tr className="settings-item">
            <td className="settings-attr flex-row">
              <h3 className="text">View Legal Moves</h3>
              &nbsp; &nbsp;{" "}
              <img
                src={infoIcon}
                data-tip={`Make moves by clicking any of the displayed legal moves at the current position. 
                This mode is enabled by default if 
                'keyboard' mode is disabled.`}
              ></img>
            </td>
            <td className="settings-attr">
              <ToggleSwitch
                name="legalMoves"
                id="showLegalMoves"
                small={true}
                currentValue={show.legalMoves || !enterByKeyboard}
                onChange={(e) => setShow(e.target.name)}
                disabled={disabled || !enterByKeyboard}
              />
            </td>
          </tr>

          {show.legalMoves && enterByKeyboard && (
            <tr className="settings-item">
              <td className="settings-attr flex-row">
                <h3 className="text">Limit for Viewing Legal Moves</h3>
                &nbsp; &nbsp;{" "}
                <img
                  src={infoIcon}
                  data-tip={`This can be set to a value only if 'keyboard' mode is enabled. Else it defaults to infinity.`}
                ></img>
              </td>
              <td className="settings-attr">
                <select
                  className="settings-select"
                  name="legalMoves"
                  id="timesToShowLegalMoves"
                  defaultValue={Infinity}
                  onChange={(e) =>
                    setTimesToShow(e.target.name, Number(e.target.value))
                  }
                  disabled={disabled}
                >
                  {numOfTimes.map((val, idx) => (
                    <option value={val} key={idx}>
                      {val}
                    </option>
                  ))}
                  disabled={disabled}
                </select>
              </td>
            </tr>
          )}

          <tr className="settings-item">
            <td className="settings-attr flex-row">
              <h3 className="text">View Score Sheet</h3>
              &nbsp; &nbsp;{" "}
              <img
                src={infoIcon}
                data-tip={`Allow viewing Score Sheet containing all the details like how many or which all moves have been played so far, in case any of you find it hard to recollect everything at any point during the game.`}
              ></img>
            </td>
            <td className="settings-attr">
              <ToggleSwitch
                name="movesTable"
                id="showMovesTable"
                small={true}
                currentValue={show.movesTable}
                onChange={(e) => setShow(e.target.name)}
                disabled={disabled}
              />
            </td>
          </tr>

          {(show.movesTable || show.legalMoves) && (
            <>
              <tr className="settings-item">
                <td className="settings-attr">
                  <h3 className="text">Limit for Viewing Score Sheet</h3>
                </td>
                <td className="settings-attr">
                  <select
                    className="settings-select"
                    name="movesTable"
                    id="timesToShowMovesTable"
                    defaultValue={Infinity}
                    onChange={(e) =>
                      setTimesToShow(e.target.name, Number(e.target.value))
                    }
                    disabled={disabled}
                  >
                    {numOfTimes.map((val, idx) => (
                      <option value={val} key={idx}>
                        {val}
                      </option>
                    ))}
                  </select>
                </td>
              </tr>

              <tr className="settings-item">
                <td className="settings-attr flex-row">
                  <h3 className="text">Show Checks</h3>
                  &nbsp; &nbsp;{" "}
                  <img
                    src={infoIcon}
                    data-tip={`Show Checks (+) in move notations (eg. Bc4+ <-> Bc4).`}
                  ></img>
                </td>
                <td className="settings-attr">
                  <ToggleSwitch
                    name="checks"
                    id="showChecks"
                    small={true}
                    currentValue={show.checks}
                    onChange={(e) => setShow(e.target.name)}
                    disabled={disabled}
                  />
                </td>
              </tr>

              <tr className="settings-item">
                <td className="settings-attr flex-row">
                  <h3 className="text">Show Captures</h3>
                  &nbsp; &nbsp;{" "}
                  <img
                    src={infoIcon}
                    data-tip={`Show Captures (x) in move notations (eg. exd6 <-> ed6).`}
                  ></img>
                </td>
                <td className="settings-attr">
                  <ToggleSwitch
                    name="captures"
                    id="showCaptures"
                    small={true}
                    currentValue={show.captures}
                    onChange={(e) => setShow(e.target.name)}
                    disabled={disabled}
                  />
                </td>
              </tr>

              <tr className="settings-item">
                <td className="settings-attr flex-row">
                  <h3 className="text">Show Mate</h3>
                  &nbsp; &nbsp;{" "}
                  <img
                    src={infoIcon}
                    data-tip={`Show Checkmate (#) in move notation (eg. Qh7# <-> Qh7).`}
                  ></img>
                </td>
                <td className="settings-attr">
                  <ToggleSwitch
                    name="mate"
                    id="showMate"
                    small={true}
                    currentValue={show.mate}
                    onChange={(e) => setShow(e.target.name)}
                    disabled={disabled}
                  />
                </td>
              </tr>
            </>
          )}

          <tr className="settings-item">
            <td className="settings-attr flex-row">
              <h3 className="text">View Chess Board</h3>
              &nbsp; &nbsp;{" "}
              <img
                src={infoIcon}
                data-tip={`Allow viewing Chess Board in case any of you find it hard to visualize everything at any point during the game.`}
              ></img>
            </td>
            <td className="settings-attr">
              <ToggleSwitch
                name="board"
                id="showBoard"
                small={true}
                currentValue={show.board}
                onChange={(e) => setShow(e.target.name)}
                disabled={disabled}
              />
            </td>
          </tr>

          {show.board && (
            <tr className="settings-item">
              <td className="settings-attr">
                <h3 className="text">Limit for Viewing Chess Board</h3>
              </td>
              <td className="settings-attr">
                <select
                  className="settings-select"
                  name="showBoard"
                  id="timesToShowBoard"
                  defaultValue={Infinity}
                  onChange={(e) =>
                    setTimesToShow(e.target.name, Number(e.target.value))
                  }
                  disabled={disabled}
                >
                  {numOfTimes.map((val, idx) => (
                    <option value={val} key={idx}>
                      {val}
                    </option>
                  ))}
                  disabled={disabled}
                </select>
              </td>
            </tr>
          )}

          <tr className="settings-item">
            <td className="settings-attr flex-row">
              <h3 className="text">Illegal Move Loss</h3>
              &nbsp; &nbsp;{" "}
              <img
                src={infoIcon}
                data-tip={`Declare game as lost to the player who makes the first Illegal Move.`}
              ></img>
            </td>
            <td className="settings-attr">
              <ToggleSwitch
                name="illegalMoveLoss"
                id="illegalMoveLoss"
                small={true}
                currentValue={illegalMoveLoss}
                onChange={() => {
                  setIllegalMoveLoss();
                  if (allow.illegalMove) setAllow("illegalMove");
                }}
                disabled={disabled}
              />
            </td>
          </tr>

          <tr className="settings-item">
            <td className="settings-attr flex-row">
              <h3 className="text">Allow Illegal Moves</h3>
              &nbsp; &nbsp;{" "}
                <img
                  src={infoIcon}
                  data-tip={`If disabled, game will be declared as lost to the player who makes the first Illegal Move.`}
                ></img>
            </td>
            <td className="settings-attr">
              <ToggleSwitch
                name="illegalMove"
                id="allowIllegalMove"
                small={true}
                currentValue={allow.illegalMove}
                onChange={(e) => {
                  setAllow(e.target.name);
                  if (illegalMoveLoss) setIllegalMoveLoss();
                }}
                disabled={disabled}
              />
            </td>
          </tr>

          {allow.illegalMove && (
            <tr className="settings-item">
              <td className="settings-attr">
                <h3 className="text">Limit for Illegal Moves</h3>
              </td>
              <td className="settings-attr">
                <select
                  className="settings-select"
                  name="illegalMove"
                  id="timesToAllowIllegalMove"
                  defaultValue={Infinity}
                  onChange={(e) =>
                    setTimesAllowed(e.target.name, Number(e.target.value))
                  }
                  disabled={disabled}
                >
                  {numOfTimes.map((val, idx) => (
                    <option value={val} key={idx}>
                      {val}
                    </option>
                  ))}
                </select>
              </td>
            </tr>
          )}

          <tr className="settings-item">
            <td className="settings-attr flex-row">
              <h3 className="text">Allow Takebacks</h3>
              &nbsp; &nbsp;{" "}
                <img
                  src={infoIcon}
                  data-tip={`Note that a move takeback can only be done if either of you accepts the request for the same by the other.`}
                ></img>
            </td>
            <td className="settings-attr">
              <ToggleSwitch
                name="takeBack"
                id="allowTakeBack"
                small={true}
                currentValue={allow.takeBack}
                onChange={(e) => setAllow(e.target.name)}
                disabled={disabled}
              />
            </td>
          </tr>

          {allow.takeBack && (
            <tr className="settings-item">
              <td className="settings-attr">
                <h3 className="text">Limit for Takebacks</h3>
              </td>
              <td className="settings-attr">
                <select
                  className="settings-select"
                  name="takeBack"
                  id="timesToAllowTakeBack"
                  defaultValue={Infinity}
                  onChange={(e) =>
                    setTimesAllowed(e.target.name, Number(e.target.value))
                  }
                  disabled={disabled}
                >
                  {numOfTimes.map((val, idx) => (
                    <option value={val} key={idx}>
                      {val}
                    </option>
                  ))}
                </select>
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default GeneralSettings;
