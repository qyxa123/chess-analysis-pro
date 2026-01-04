import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import GameInput from './pages/GameInput'
import GameReview from './pages/GameReview'

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<GameInput />} />
          <Route path="/review" element={<GameReview />} />
        </Routes>
      </Layout>
    </Router>
  )
}

export default App