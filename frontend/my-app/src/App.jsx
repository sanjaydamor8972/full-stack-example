import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import axios from 'axios'
import { useEffect } from 'react'   

function App() {
  const [jokes, setjokes] = useState([])

  useEffect(() => {
    axios.get('/api/jokes')
      .then(response => {
        setjokes(response.data)
      })
      .catch(error => {
        console.error('Error fetching jokes:', error);
      })
  }, [])  // ✅ important

  return (
    <>
      <div>
        <h1>Fullstack webdevelopment</h1>
      </div>

      <p>Jokes: {jokes.length}</p>

      {
        jokes.map((joke) => (
          <div key={joke.id}>
            <h3>{joke.title || "Joke"}</h3>
            <p>{joke.joke}</p>
          </div>
        ))
      }
    </>
  )
}

export default App
