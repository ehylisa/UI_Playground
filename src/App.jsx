import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Sidebar from './components/layout/Sidebar'
import Home from './pages/Home'
import ButtonDoc from './pages/ButtonDoc'
import InputDoc from './pages/InputDoc'
import CardDoc from './pages/CardDoc'
import BadgeDoc from './pages/BadgeDoc'
import styles from './App.module.css'

export default function App() {
  return (
    <BrowserRouter>
      <div className={styles.layout}>
        <Sidebar />
        <main className={styles.main}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/components/button" element={<ButtonDoc />} />
            <Route path="/components/input" element={<InputDoc />} />
            <Route path="/components/card" element={<CardDoc />} />
            <Route path="/components/badge" element={<BadgeDoc />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  )
}
