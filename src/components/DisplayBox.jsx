import styles from './DisplayBox.module.css';

const DisplayBox = ({ displayVal }) => {
  return  <input className={styles.display} type="text" value={displayVal} readOnly /> 
};

export default DisplayBox;