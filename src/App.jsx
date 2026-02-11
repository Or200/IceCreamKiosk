import { useState } from "react";
import "./App.css";
import Header from "./components/Header/Header";
import FlavorList from "./components/FlavorList/FlavorList";

function App() {
  return (
    <>
      <Header />
      <div className="displayCard">
        <FlavorList />
      </div>
    </>
  );
}

export default App;
