// src/components/HomeCounter.jsx

import React, { useState, useEffect, useRef } from 'react';
// Step 1: Import Link for navigation
import { Link } from 'react-router-dom';
import './styles.css'; // We'll reuse the same styles

const HomeCounter = () => {
    // All the counter logic is identical to About.jsx
    const [count, setCount] = useState(0);
    const [goal, setGoal] = useState(null);
    const [inputValue, setInputValue] = useState('');
    const [isAlertVisible, setAlertVisible] = useState(false);

    const intervalRef = useRef(null);
    const audioRef = useRef(null);

    // useEffect(() => {
    //     if (goal !== null && count >= goal) {
    //         setAlertVisible(true);
    //         clearInterval(intervalRef.current);
    //         intervalRef.current = null;
    //         if (audioRef.current) {
    //             audioRef.current.play().catch(error => console.error("Audio play failed:", error));
    //         }
    //         if (count > goal) setCount(goal);
    //     }
    // }, [count, goal]);

    // const handleSetGoal = () => {
    //     const newGoal = parseInt(inputValue, 10);
    //     if (!isNaN(newGoal) && newGoal > 0) {
    //         setGoal(newGoal);
    //     } else {
    //         alert("Please enter a valid number greater than 0.");
    //     }
    // };

    function handleStart() {
        // if (goal === null || intervalRef.current !== null || count >= goal) return;
        // intervalRef.current = setInterval(() => {
        setCount(count + 1  );
        // }, 1000);
    }

    function handleStop() {
        
        if(count==0)
        {
            alert("Counter is already at 0");
            setCount(0);                
        }
        else
        {
            setCount(count - 1);
        }   

        // clearInterval(intervalRef.current);
        // intervalRef.current = null;
    }

function handleReset() {
    // clearInterval(intervalRef.current);
    // intervalRef.current = null;
    setCount(0);
    // setGoal(null);
    // setInputValue('');
    // setAlertVisible(false);
    // if (audioRef.current) {
        // audioRef.current.pause();
        // audioRef.current.currentTime = 0;
    // }
}

return (
    <div className="container">
        <audio ref={audioRef} src="/success.mp3" preload="auto" />

        {isAlertVisible && (
            <div className="alert-overlay">
                <div className="alert-box">
                    <p>Congratulations! You reached your goal of {goal}.</p>
                    <button onClick={handleReset}>Close & Reset</button>
                </div>
            </div>
        )}

        {/* <div className="goal-setter">
                <input
                    type="number"
                    className="goal-input"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    placeholder="0"
                />
                <button className="button-3d" onClick={handleSetGoal}>
                    {goal === null ? 'Set Goal' : 'Update Goal'}
                </button>
            </div> */}

        <h1 className="count-display">{count}</h1>
        <div className="button-group">
            <button className="button-3d start-button" onClick={handleStart}
            // disabled={goal === null || count >= goal || intervalRef.current !== null}
            >
                +
            </button>
            <button className="button-3d stop-button" onClick={handleStop}
            // disabled={goal === null || intervalRef.current === null}
            >
                -
            </button>
            <button className="button-3d reset-button" onClick={handleReset}
            // disabled={goal === null && count === 0}
            >
                Reset
            </button>
        </div>
{/* color: '#8a9ab0' */}
        {goal === null && <p style={{ marginTop: '20px', color: '#246ed6ff' }}>  </p>}

        {/* Step 2: Add the Next button as a Link */}
        <Link to="/about" className="next-button">
           Auto Timer
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="9 18 15 12 9 6"></polyline>
            </svg>
        </Link>
    </div>
);
};

export default HomeCounter;