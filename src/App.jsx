import "./App.css";
import SignUp from "./component/SignUp/SignUp";
import SignIn from "./component/SignIn/SignIn";
import { useState } from "react";

function App() {
  const [toggle, setToggle] = useState(false);
  return (
    <>
      <div className="container">
        {toggle ? (
          <SignIn setToggle={setToggle} />
        ) : (
          <SignUp setToggle={setToggle} />
        )}
      </div>
    </>
  );
}

export default App;
