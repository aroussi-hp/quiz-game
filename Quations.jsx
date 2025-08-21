import React, { useState } from "react";
import quiz from "./quiz";
import { useNavigate } from "react-router-dom";
let text="1"


const Quations = () => {
   const navigate=useNavigate()
  const [answers, setAnswers] = useState({});
  const [score, setScore] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  

  const handleChoice = (questionIndex, choice) => {
    setAnswers((prev) => {
      const previousAnswer = prev[questionIndex];
      const correct = quiz[questionIndex].correct_answer;

      

      if (previousAnswer === correct && choice !== correct) {
        setScore(score-1)
      } else if (previousAnswer !== correct && choice === correct) {
        setScore(score+1)
      }


      return { ...prev, [questionIndex]: choice };
    });
  };

  const handleSubmit = () => {
    setSubmitted(true);
  };

  return (
    <div className="quiz">
      <h1 className="qtest">Low Difficulty</h1>

      {quiz.map((q, index) => (
        <div key={index} className="question">
          <h3>{q.question}</h3>
          <div className="choices">
            {[q.choice1, q.choice2, q.choice3].map((choice) => {
              const isSelected = answers[index] === choice;
              return (
                <div
                  
                  className={`choice ${isSelected ? "selected" : ""} ${
                    submitted ? "disabled" : ""
                  }`}
                  onClick={() => !submitted && handleChoice(index, choice)}
                >
                  {choice}
                </div>
              );
            })}
          </div>
        </div>
      ))}
        

      <button
        onClick={handleSubmit}
        disabled={submitted}
        className={`submit-btn ${submitted ? "disabled" : ""}`}
      >
        Submit
      </button>
      
      
      
     

      {submitted &&  <div>  <button onClick={()=>navigate("/")}
        className={'submit-btn' }
        >
        Backhome
       
      </button> <h2 className="score">Your Score: {score}</h2>
      

      {submitted && <div>
        {score<10? <h1>you lose</h1>:score===20?<h1>excellent</h1>:<h1>good job</h1>}
        </div>}
      
      </div> }
    </div>
  );
};

export default Quations;


