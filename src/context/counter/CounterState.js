import React, { useReducer } from "react";

import CounterContext from "./CounterContext";
import CounterReducer from "./CounterReducer";

import { SET_ALL_COUNTERS, SET_COUNTER, DECREMENT_COUNTER } from "../types";
import { MAX_TIMES } from "../../config/constants";

const CounterState = (props) => {
  const initialState = {
    legalMoves: MAX_TIMES,
    movesTable: MAX_TIMES,
    board: MAX_TIMES,
    illegalMoves: MAX_TIMES,
    takebacks: MAX_TIMES,
  };

  const [state, dispatch] = useReducer(CounterReducer, initialState);

  const setAllCounters = (allCounters) => {
    dispatch({ type: SET_ALL_COUNTERS, payload: allCounters });
  };

  const setCounter = (counterName, counterValue) => {
    dispatch({ type: SET_COUNTER, payload: { counterName, counterValue } });
  };

  const decrementCounter = (counterName) => {
    dispatch({ type: DECREMENT_COUNTER, payload: { counterName } });
  };

  return (
    <CounterContext.Provider
      value={{
        legalMoves: state.legalMoves,
        movesTable: state.movesTable,
        board: state.board,
        illegalMoves: state.illegalMoves,
        takebacks: state.takebacks,
        setAllCounters,
        setCounter,
        decrementCounter,
      }}
    >
      {props.children}
    </CounterContext.Provider>
  );
};

export default CounterState;
