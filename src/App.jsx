import { useState } from 'react'
import './App.css'

function App() {
  // useState variable declaration...................
  const [count, setCount] = useState(10)

  // How to working useState in function..............
  const countHandle = () => {
    if (count > 0) {
      setCount(count - 1)
    }
  }

  return (
    <>
       {/*...............Passing useState in Component...............*/}
      <div className="card">
        <h1 className='count'>{count}</h1>
        <button onClick={countHandle}>
          Decrement
        </button>
      </div>
    </>
  )
}

export default App



