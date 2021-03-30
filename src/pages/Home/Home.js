import React from "react";
import { Link } from "react-router-dom";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faUserFriends,
  faUsers,
  faDesktop,
  faArrowRight,
  faStar,
  faPlus,
} from "@fortawesome/free-solid-svg-icons";

import visual from "../../assets/visual.jpg";
import friends from "../../assets/friends.jpg";
import chat from "../../assets/chat.png";
import settings from "../../assets/settings.png";
import export_img from "../../assets/export.png";
import no_reg from "../../assets/no_reg.png";
import no_ads from "../../assets/no_ads.png";
import p2p from "../../assets/p2p.png";

import "./Home.scss";

const Home = () => {
  return (
    <main className="main-home">
      <div className="home-container">
        <div className="play-btn">
          <button className="btn-lg">
            <Link to="/play/friend">
              <FontAwesomeIcon icon={faUserFriends} />
              <span>&nbsp;Play</span>
            </Link>
          </button>
        </div>

        <div className="intro">
          <img src={visual} className="intro-img"></img>
          <div className="intro-content">
            <h2 className="intro-heading">Play Chess blindfolded!</h2>
            <p className="lead">
              <FontAwesomeIcon icon={faArrowRight} /> &nbsp; Develop a mental
              model of the chess board and the positions of all pieces.
            </p>
            <p className="lead">
              <FontAwesomeIcon icon={faArrowRight} /> &nbsp; Calculate long
              sequences of moves in your mind.
            </p>
            <h3 className="intro-subheading">What's so much in it?</h3>
            <p className="lead">
              <FontAwesomeIcon icon={faPlus} /> &nbsp; Improve memory,
              visualisation and concentration skills.
            </p>
            <p className="lead">
              <FontAwesomeIcon icon={faPlus} /> &nbsp; Boost confidence in
              over-the-board chess.
            </p>
            <p className="lead">
              <FontAwesomeIcon icon={faPlus} /> &nbsp; Deeper insight into one's
              own and others motives.
            </p>
          </div>
        </div>

        <div className="info">
          <div className="info-content">
            <h2 className="info-heading">Play against your Friend</h2>
            <p className="lead mb-1">
              <FontAwesomeIcon icon={faArrowRight} /> &nbsp; Use/Share unique
              Game Code from/to friend to play.
            </p>
            <p className="lead mb-1">
              <FontAwesomeIcon icon={faArrowRight} /> &nbsp; Enter your moves
              via text using <i>Standard Chess Notation</i>.
            </p>
            <p className="lead mb-1">
              <FontAwesomeIcon icon={faArrowRight} /> &nbsp; See notation/score
              sheet and board in case any of you forget how the position looks
              like at any point.
            </p>
          </div>
          <img src={friends} className="friends-img"></img>
        </div>

        <div className="info">
          <img src={chat} className="img"></img>
          <div className="info-content">
            <h2 className="info-heading">Chat with your friends</h2>
            <p className="lead">
              <FontAwesomeIcon icon={faArrowRight} /> &nbsp; Built-in Chat for
              you to communicate with your friends during or after play to make
              it more engaging.
            </p>
          </div>
        </div>

        <div className="info">
          <div className="info-content">
            <h2 className="info-heading">
              Customize Game Settings as you like
            </h2>
            <p className="lead">
              <FontAwesomeIcon icon={faArrowRight} /> &nbsp; Allow/disallow
              illegal moves, takebacks, viewing legal moves, score/notation
              sheet and chess board and more!
            </p>
            <p className="lead">
              <FontAwesomeIcon icon={faArrowRight} /> &nbsp; Set a frequency
              limit for the above settings to make it even more challenging.
            </p>
          </div>
          <img src={settings} className="img"></img>
        </div>

        <div className="info">
          <img src={export_img} className="img"></img>
          <div className="info-content">
            <h2 className="info-heading">Export your games</h2>
            <p className="lead">
              <FontAwesomeIcon icon={faArrowRight} /> &nbsp; Simply copy the PGN
              (Portable Game Notation) string after the game ends, and paste it
              onto a file. We do not store any of your data.
            </p>
            <p className="lead">
              <FontAwesomeIcon icon={faArrowRight} /> &nbsp; Analyze and improve
              your games later with your favourite Chess Engine(s).
            </p>
          </div>
        </div>

        <div className="banner">
          <div className="banner-item">
            <img src={no_reg} className="banner-img"></img>
            <h2 className="sub-heading">No registration required</h2>
            <p className="lead lead-sm">
              Just a username for your friend to identify you
            </p>
          </div>
          <div className="banner-item">
            <img src={no_ads} className="banner-img"></img>
            <h2 className="sub-heading">No annoying ads</h2>
          </div>
          <div className="banner-item">
            <img src={p2p} className="banner-img"></img>
            <h2 className="sub-heading">Peer to Peer Network</h2>
          </div>
        </div>

        <p className="lead-sm center mb-2">
          This app is completely free and open source. If you found it useful,
          please consider{" "}
          <a
            href="https://www.buymeacoffee.com/pranavmodx"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span style={{ color: "#3b5998" }}>supporting</span>
          </a>{" "}
          to help sustain and improve the app.
        </p>
      </div>
    </main>
  );
};

export default Home;
