import React from 'react'
import { Routes, Route } from 'react-router-dom'

import Header from './Components/Header'
import Home from './Pages/Home'

function App() {
    return (
        <>
            <Header />

            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/saved-profiles" element={<SavedProfiles />} />
            </Routes>
        </>
    )
}

export default App