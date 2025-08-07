 import React, { useState, useEffect } from 'react';
import './Todo.css';

const Todo = ({ onClose }) => {
    const [todos, setTodos] = useState(() => {
        // Get the todos from localStorage
        const savedTodos = localStorage.getItem('todos');
        // If there are todos, parse them, otherwise return an empty array
        if (savedTodos) {
            return JSON.parse(savedTodos);
        } else {
            return [];
        }
    });
    const [inputValue, setInputValue] = useState('');
    const [editValue, setEditValue] = useState('');

    // --- Save todos to localStorage whenever they change ---
    useEffect(() => {
        localStorage.setItem('todos', JSON.stringify(todos));
    }, [todos]);

    // --- HANDLER FUNCTIONS ---

    const handleAddTodo = (e) => {
        if (inputValue === '') {
            alert("Please enter a task");
            e.preventDefault();
            return;
        }
        e.preventDefault();
        if (!inputValue.trim()) return;
        const newTodo = {
            id: Date.now(),
            text: inputValue,
            isEditing: false,
        };
        setTodos([...todos, newTodo]);
        setInputValue('');
    };

    const handleDeleteTodo = (id) => {
        setTodos(todos.filter(todo => todo.id !== id));
    };

    const handleToggleEdit = (id, currentText) => {
        setTodos(todos.map(todo => {
            if (todo.id === id) {
                setEditValue(currentText);
                return { ...todo, isEditing: !todo.isEditing };
            }
            return { ...todo, isEditing: false };
        }));
    };

    const handleUpdateTodo = (id) => {
        if (editValue === '') {
            alert("Please enter a task");
            return;
        }
        if (!editValue.trim()) return;
        setTodos(todos.map(todo => {
            if (todo.id === id) {
                return { ...todo, text: editValue, isEditing: false };
            }
            return todo;
        }));
    };

    return (
        <div className="todo-overlay">
            <div className="todo-container">
                <div className="todo-header">
                    <h2>My Tasks</h2>
                    <button className="close-button" onClick={onClose}>×</button>
                </div>

                <form className="todo-form" onSubmit={handleAddTodo}>
                    <input
                        type="text"
                        className="todo-input"
                        value={inputValue}
                        onChange={(e) => setInputValue(e.target.value)}
                        placeholder="Add a new task..."
                    />
                    <button type="submit" className="add-button">Add</button>
                </form>

                <ul className="todo-list">
                    {todos.map(todo => (
                        <li key={todo.id} className={todo.isEditing ? 'editing' : ''}>
                            {todo.isEditing ? (
                                <input
                                    type="text"
                                    className="edit-input"
                                    value={editValue}
                                    onChange={(e) => setEditValue(e.target.value)}
                                    autoFocus
                                />
                            ) : (
                                <span className="todo-text">{todo.text}</span>
                            )}

                            <div className="todo-actions">
                                {todo.isEditing ? (
                                    <button className="action-button save" onClick={() => handleUpdateTodo(todo.id)}>Save</button>
                                ) : (
                                    <button className="action-button edit" onClick={() => handleToggleEdit(todo.id, todo.text)}>Edit</button>
                                )}
                                <button className="action-button delete" onClick={() => handleDeleteTodo(todo.id)}>Delete</button>
                            </div>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
};

export default Todo;