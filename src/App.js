import React from "react";
import { BrowserRouter as Router, Route, Switch } from "react-router-dom";

import GameState from "./context/game/GameState";
import HumanGameState from "./context/humanGame/HumanGameState";
import P2PState from "./context/P2P/P2PState";
import SettingsState from "./context/settings/SettingsState";
import CounterState from "./context/counter/CounterState";

import Navbar from "./components/common/Navbar/Navbar";
import Footer from "./components/common/Footer/Footer";

import Home from "./pages/Home/Home";
import PlayAgainstFriend from "./pages/PlayAgainstHuman/PlayAgainstFriend";
import NotFound from "./pages/NotFound/NotFound";

import "./App.scss";

import { Toaster } from "react-hot-toast";

const App = () => {
  return (
    <Router>
      <div className="App">
        <Navbar />
        <Switch>
          <GameState>
            <SettingsState>
              <CounterState>
                <Route exact path="/" component={Home} />
                <Route exact path="/play/friend">
                  <HumanGameState>
                    <P2PState>
                      <PlayAgainstFriend />
                    </P2PState>
                  </HumanGameState>
                </Route>
              </CounterState>
            </SettingsState>
          </GameState>
          <Route component={NotFound} />
        </Switch>
        <Footer />
        <Toaster position="bottom-center" />
      </div>
    </Router>
  );
};

export default App;
