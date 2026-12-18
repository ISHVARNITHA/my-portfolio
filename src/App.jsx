import { useState } from 'react';
import './App.css'

// Components
import Navbar from './components/Navbar'
import Footer from './components/Footer'

// Sections
import Hero from './sections/Hero'
import About from './sections/About'
import Skills from './sections/Skills'
import Projects from './sections/Projects'
import Education from './sections/Education'
import Contact from './sections/Contact'

function App() {
  
  const[theme, setTheme] = useState('dark')
  const handleThemeToggle = () => {
    setTheme(current => current === 'dark' ? 'light' : 'dark')
  }


    return (
        <div className={`app ${theme}-theme`}>
            <Navbar theme={theme} onThemeToggle={handleThemeToggle} />

            <main>
                <Hero />
                <About />
                <Skills />
                <Projects />
                <Education />
                <Contact />
            </main>

            <Footer />
        </div>
    );

}

export default App;
