import React, { useState } from 'react';
import Login from './Login';
import HomePage from './HomePage';
import './App.css';

function App() {
    const [isLoggedIn, setIsLoggedIn] = useState(false);

    const handleLogin = () => {
        setIsLoggedIn(true);
    };

    return (
        <div className="App">
            {isLoggedIn ? <HomePage /> : <Login onLogin={handleLogin} />}
        </div>
    );
}

export default App;