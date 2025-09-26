import { useState } from 'react'
import reactLogo from './assets/react.svg'
import foto from './assets/oferta04g.gif'
import Header from './components/Header'
import Nav from './components/Nav'
import Section from './components/Section'
import Aside from './components/Aside'
import Footer from './components/Footer'


import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <main>
      <img src={foto} alt="" />
      <Header />
      <Nav />
      <Section />
      <Aside />
      <Footer />
    </main>
  )
}

export default App
