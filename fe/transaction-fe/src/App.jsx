// src/App.jsx
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Add from './pages/Add';
import Edit from './pages/Edit'; 
import View from './pages/View'; 

function App() {
    return (
        <Router>
            <div style={{minHeight: '100vh', backgroundColor: '#f4f4f9'}}>
                <header style={{backgroundColor: '#fff', padding: '15px 20px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)'}}>
                    <h1 style={{margin: 0, color: '#007bff'}}>Transaction CRUD Simulator</h1>
                </header>
                <main>
                    <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="/add" element={<Add />} />
                        <Route path="/edit/:id" element={<Edit />} />
                        <Route path="/view/:id" element={<View />} />
                    </Routes>
                </main>
            </div>
        </Router>
    );
}

export default App;