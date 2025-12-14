import DisplayBox from "./components/DisplayBox";
import ButtonsContainer from "./components/ButtonsContainer";
import styles from "./App.module.css";
import { useState } from "react";

function App() {
  let [currVal, setCurrVal] = useState("");

  const onButtonClick = (buttonText) => {
    if(buttonText === "C"){
      setCurrVal("");
    }
    else if(buttonText === "="){
      let result = eval(currVal);
      setCurrVal(result);
    }
    else{
      let newDisplayVal = currVal + buttonText;
      setCurrVal(newDisplayVal);
    }
  };

  return (
    <div className={styles.calculator}>
      <DisplayBox displayVal={currVal} />
      <ButtonsContainer
        onButtonClick={onButtonClick}
      ></ButtonsContainer>
    </div>
  );
}

export default App;
