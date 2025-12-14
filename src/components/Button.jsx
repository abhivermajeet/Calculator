import styles from "./Button.module.css";
    
const Button = ({ btn, onButtonClick }) => {
  return <button className={styles.button} onClick={() =>onButtonClick(btn)}>{btn}</button>;
};

export default Button;
