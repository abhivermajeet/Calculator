import Button from "./Button.jsx";
import styles from "./ButtonsContainer.module.css";

const ButtonsContainer = ({ onButtonClick }) => {
  let buttons = [
    "C",
    "1",
    "2",
    "+",
    "3",
    "4",
    "-",
    "5",
    "6",
    "*",
    "7",
    "8",
    "/",
    "=",
    "9",
    "0",
    ".",
  ];

  

  return (
    <div className={styles.buttonsContainer}>
      {buttons.map((button) => (
        <Button key={button} btn={button} onButtonClick={onButtonClick}></Button>
      ))}
    </div>
  );
};

export default ButtonsContainer;
