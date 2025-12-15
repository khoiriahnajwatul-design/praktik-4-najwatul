import React, { useState } from 'react';
import './TodoList.css';

const TodoList = () => {
    const [todos, setTodos] = useState([]);
    const [inputValue, setInputValue] = useState('');
    const [filter, setFilter] = useState('all'); // all, active, completed

    // Step 2: Implementasi fungsi-fungsi yang diperlukan
    const addTodo = () => {
        if (inputValue.trim() === '') return;
        
        const newTodo = {
            id: Date.now(),
            text: inputValue.trim(),
            completed: false,
            createdAt: new Date().toLocaleString()
        };
        
        setTodos(prevTodos => [...prevTodos, newTodo]);
        setInputValue('');
    };

    const deleteTodo = (id) => {
        setTodos(prevTodos => prevTodos.filter(todo => todo.id !== id));
    };

    const toggleComplete = (id) => {
        setTodos(prevTodos => 
            prevTodos.map(todo => 
                todo.id === id ? { ...todo, completed: !todo.completed } : todo
            )
        );
    };

    const handleKeyPress = (e) => {
        if (e.key === 'Enter') {
            addTodo();
        }
    };

    // Step 3: Filter todos berdasarkan status
    const filteredTodos = todos.filter(todo => {
        switch (filter) {
            case 'active':
                return !todo.completed;
            case 'completed':
                return todo.completed;
            default:
                return true;
        }
    });

    // Step 4: Hitung statistics
    const totalTodos = todos.length;
    const activeTodos = todos.filter(todo => !todo.completed).length;
    const completedTodos = todos.filter(todo => todo.completed).length;

    return (
        <div className="todo-container">
            <h2>Todo List App</h2>
            
            {/* Input untuk menambah todo baru */}
            <div className="todo-input-section">
                <input
                    type="text"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onKeyPress={handleKeyPress}
                    placeholder="Masukkan todo baru..."
                    className="todo-input"
                />
                <button onClick={addTodo} className="add-btn">
                    Tambah
                </button>
            </div>

            {/* Filter buttons */}
            <div className="filter-section">
                <button 
                    onClick={() => setFilter('all')}
                    className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
                >
                    All ({totalTodos})
                </button>
                <button 
                    onClick={() => setFilter('active')}
                    className={`filter-btn ${filter === 'active' ? 'active' : ''}`}
                >
                    Active ({activeTodos})
                </button>
                <button 
                    onClick={() => setFilter('completed')}
                    className={`filter-btn ${filter === 'completed' ? 'active' : ''}`}
                >
                    Completed ({completedTodos})
                </button>
            </div>

            {/* Statistics */}
            <div className="statistics">
                <p>Total: {totalTodos} | Active: {activeTodos} | Completed: {completedTodos}</p>
            </div>

            {/* List todo items */}
            <div className="todo-list">
                {filteredTodos.length === 0 ? (
                    <p className="no-todos">
                        {filter === 'all' 
                            ? 'Belum ada todo' 
                            : filter === 'active' 
                            ? 'Tidak ada todo aktif' 
                            : 'Tidak ada todo yang selesai'}
                    </p>
                ) : (
                    filteredTodos.map(todo => (
                        <div key={todo.id} className={`todo-item ${todo.completed ? 'completed' : ''}`}>
                            <div className="todo-content">
                                <input
                                    type="checkbox"
                                    checked={todo.completed}
                                    onChange={() => toggleComplete(todo.id)}
                                    className="todo-checkbox"
                                />
                                <span className="todo-text">{todo.text}</span>
                                <small className="todo-date">{todo.createdAt}</small>
                            </div>
                            <button 
                                onClick={() => deleteTodo(todo.id)}
                                className="delete-btn"
                            >
                                ×
                            </button>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};

export default TodoList;