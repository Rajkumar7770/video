import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { WelcomeScreen } from './screens/WelcomeScreen';
import { MainScreen } from './screens/MainScreen';
import { HistoryScreen } from './screens/HistoryScreen';

function App() {
    return (
        <Router>
            <div className="app">
                <Routes>
                    <Route path="/" element={<WelcomeScreen />} />
                    <Route path="/home" element={<MainScreen />} />
                    <Route path="/history" element={<HistoryScreen />} />
                    <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
            </div>
        </Router> 
    );
}

export default App;
