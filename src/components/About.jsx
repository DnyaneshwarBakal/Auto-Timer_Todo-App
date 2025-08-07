import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import './styles.css';
import Todo from './Todo.jsx'; // Import the new Todo component

const About = () => {
    // --- STATE ---
    const [count, setCount] = useState(0);
    const [goal, setGoal] = useState(null);
    const [inputValue, setInputValue] = useState('');
    const [isAlertVisible, setAlertVisible] = useState(false);
    const [isRunning, setIsRunning] = useState(false);
    const [isTodoVisible, setTodoVisible] = useState(false); // State for Todo modal

    // --- REFS ---
    const audioRef = useRef(null);
    const navigate = useNavigate();

    // --- EFFECTS ---
    useEffect(() => {
        let interval = null;
        if (isRunning && count < goal) {
            interval = setInterval(() => {
                setCount(prevCount => prevCount + 1);
            }, 1000);
        }
        if (count >= goal && goal !== null) {
            setIsRunning(false);
            setAlertVisible(true);
            if (audioRef.current) {
                audioRef.current.play().catch(error => console.error("Audio play failed:", error));
            }
        }
        return () => clearInterval(interval);
    }, [isRunning, count, goal]);

    // --- HANDLER FUNCTIONS ---
    const handleSetGoal = () => {
        const newGoal = parseInt(inputValue, 10);
        if (!isNaN(newGoal) && newGoal > 0) {
            setGoal(newGoal);
            setIsRunning(false);
        } else {
            alert("Please enter a valid number greater than 0.");
        }
    };

    function handleStart() {
        if (goal !== null && count < goal) {
            setIsRunning(true);
        }
    }

    function handleStop() {
        setIsRunning(false);
    }

    function handleReset() {
        setIsRunning(false);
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
        <>
            {isTodoVisible && <Todo onClose={() => setTodoVisible(false)} />}
            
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
                        // disabled={!isRunning}
                        disabled={isRunning || (goal === null && count === 0)}

                    >
                        Stop
                    </button>
                    <button
                        className="button-3d reset-button"
                        onClick={handleReset}
                        disabled={isRunning || (goal === null && count === 0)}
                    >
                        Reset
                    </button>
                </div>
                
                <div className="footer-container">
                    <div className="footer-message-wrapper">
                      {goal === null && <p className="footer-message">Please set a goal to start the counter.</p>}
                    </div>
                </div>

                <div className="navigation-footer">
                    <button className="back-button" onClick={handleGoBack}>
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg>
                        Back
                    </button>
                    <button className="todo-toggle-button" onClick={() => setTodoVisible(true)}>
                        Todo
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
                    </button>
                </div>
            </div>
        </>
    );
};

export default About;