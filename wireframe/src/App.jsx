import { useState } from 'react'
import Header from './components/Header'
import Nav from './components/Nav'
import Section from './components/Section'
import Footer from './components/Footer'

import './App.css'

function App() {

  return (
    <main>
        <Header />
        <Nav />
        <Section></Section>
        <Footer />
    </main>
  )
}

export default App
