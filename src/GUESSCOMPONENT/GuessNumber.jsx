import { useState } from "react";
import styles from "./GuessNumber.module.css";

function GuessNumber() {
  const [val, setval] = useState("");
  const [result, setresult] = useState("");

  const [rand] = useState(Math.floor(Math.random() * 10) + 1);

  function handleval(e) {
    setval(e.target.value);
  }

  function check() {
    let guess = Number(val);

  if(guess<1 || guess>10){
     setresult("NUMBER 1 TO 10 ONLY")
        alert("INVALID")
  }
  else{
      if (guess == rand) {
      setresult("YOU WON");
      alert("CONGRALUAION");
    } else if (guess > rand) {
      setresult("GUESS NUMBER IS GREATER");
    } else if (guess < rand) {
      setresult("GUESS NUMBER IS LESS");
    }
     else {
      setresult("invalid");
    }
  }}
  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <div className={styles.icon}>🎯</div>

        <h1>Guess The Number</h1>

        <p className={styles.subtitle}>Pick a number between 1 and 10</p>

        <input
          type="number"
          placeholder="Enter your guess"
          className={styles.input}
          onChange={handleval}
        />

        <button className={styles.btn} onClick={check}>
          Check Guess
        </button>

        <div className={styles.result}>
          <span>🎯 Result</span>
          <h2>{result || "Start Guessing"}</h2>
        </div>
      </div>
    </div>
  );
}

export default GuessNumber;
