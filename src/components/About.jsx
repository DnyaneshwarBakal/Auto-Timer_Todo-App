 // about.jsx

import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import './styles.css';

const About = () => {
    // --- STATE ---
    const [count, setCount] = useState(0);
    const [goal, setGoal] = useState(null);
    const [inputValue, setInputValue] = useState('');
    const [isAlertVisible, setAlertVisible] = useState(false);
    
    // Step 1: Add a new state to explicitly track if the timer is running.
    const [isRunning, setIsRunning] = useState(false);

    // --- REFS ---
    const audioRef = useRef(null);
    const navigate = useNavigate();

    // --- EFFECTS ---

    // Step 2: Create a dedicated useEffect to manage the timer interval.
    // This hook runs whenever `isRunning` or `goal` changes.
    useEffect(() => {
        let interval = null;

        // If the timer should be running and we haven't reached the goal...
        if (isRunning && count < goal) {
            interval = setInterval(() => {
                setCount(prevCount => prevCount + 1);
            }, 1000);
        }

        // ...but if the count reaches the goal, stop the timer.
        if (count >= goal && goal !== null) {
            setIsRunning(false);
            setAlertVisible(true);
            if (audioRef.current) {
                audioRef.current.play().catch(error => console.error("Audio play failed:", error));
            }
        }

        // The cleanup function: This runs whenever the component unmounts
        // or before the effect runs again. It's the perfect place to clear the interval.
        return () => clearInterval(interval);

    }, [isRunning, count, goal]); // Re-run the effect if these values change


    // --- HANDLER FUNCTIONS ---

    const handleSetGoal = () => {
        const newGoal = parseInt(inputValue, 10);
        if (!isNaN(newGoal) && newGoal > 0) {
            setGoal(newGoal);
            // Stop the timer if a new goal is set while it's running
            setIsRunning(false);
        } else {
            alert("Please enter a valid number greater than 0.");
        }
    };

    // Step 3: Simplify the handler functions to just manage the `isRunning` state.
    function handleStart() {
        if (goal !== null && count < goal) {
            setIsRunning(true);
        }
    }

    function handleStop() {
        setIsRunning(false);
    }

    function handleReset() {
        setIsRunning(false); // Stop the timer
        setCount(0);
        setGoal(null);
        setInputValue('');
        setAlertVisible(false);
        if (audioRef.current) {
            audioRef.current.pause();
            audioRef.current.currentTime = 0;
        }
    }

    const handleGoBack = () => {
        navigate(-1);
    };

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

            <div className="goal-setter">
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
            </div>

            <h1 className="count-display">{count}</h1>
            <div className="button-group">
                {/* Step 4: Update the disabled logic to be much simpler */}
                <button
                    className="button-3d start-button"
                    onClick={handleStart}
                    disabled={isRunning || goal === null || count >= goal}
                >
                    Start
                </button>
                <button
                    className="button-3d stop-button"
                    onClick={handleStop}
                    disabled={!isRunning}
                >
                    Stop
                </button>
                <button
                    className="button-3d reset-button"
                    onClick={handleReset}
                    disabled={goal === null && count === 0}
                >
                    Reset
                </button>
            </div>
            
            {goal === null && <p style={{marginTop: '20px', color: '#246ed6ff'}}>Please set a goal to start the counter.</p>}
            
            <button className="back-button" onClick={handleGoBack}>
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="15 18 9 12 15 6"></polyline>
                </svg>
                Back
            </button>
        </div>
    );
};

export default About; 

 