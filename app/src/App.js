/**
 * @description      :
 * @author           : DHANUSH
 * @group            :
 * @created          : 04/10/2025 - 13:49:19
 *
 * MODIFICATION LOG
 * - Version         : 1.0.0
 * - Date            : 04/10/2025
 * - Author          : DHANUSH
 * - Modification    :
 **/
import "./App.css";
import { useState, useRef } from "react";

function App() {
  const [expression, setExpression] = useState("");
  const [result, setResult] = useState("");
  const inputButtons = [
    7,
    8,
    9,
    "+",
    4,
    5,
    6,
    "-",
    1,
    2,
    3,
    "*",
    "C",
    0,
    "=",
    "/",
  ];

  const calc = (value) => {
    try {
      if (value === "C") {
        setExpression("");
        setResult("");
        return;
      } else if (value === "=") {
        const res = eval(expression);
        console.log(res);
        res === undefined ? setResult("Error") : setResult(res);
      } else {
        setExpression((prev) => prev + value);
      }
    } catch (error) {
      setExpression("");
    }
  };

  return (
    <div className="App">
      <div className="container">
        <div className="inputBox">
          <input
            type="text"
            value={expression}
            className="inputField"
            disabled
          />
          <div>{String(result)}</div>
        </div>

        <div className="calculatorBox">
          {inputButtons.map((ele) => {
            return (
              <button key={ele} onClick={() => calc(ele)}>
                {ele}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default App;
