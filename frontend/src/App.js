// frontend/src/App.js
import React, { useState } from "react";
import Login from "./login";
import Taches from "./Taches";

function App() {
  const [token, setToken] = useState(localStorage.getItem("token") || "");

  return (
    <div>
      {!token ? <Login setToken={setToken} /> : <Taches token={token} />}
    </div>
  );
}

export default App;
