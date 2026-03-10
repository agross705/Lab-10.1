import { useEffect, useState } from 'react'
import Dashboard from './components/Dashboard'
// import './App.css'

function App() {
  const [count, setCount] = useState(0)
  const [history, setHistory] = useState(null)

  function increment() {
    setCount(count + 1)
  }
  function decrement() {
    setCount(count - 1)
  }

  useEffect( /* sets history from prev session */
    () => {
      const test = JSON.parse(localStorage.getItem("history"))
      // setHistory(JSON.parse(localStorage.getItem("history")))
      console.log(localStorage.getItem("history"))
      console.log(test)
      setHistory(test)
    }, [] /* empty dependacy array */
  )

  useEffect(
    () => {console.log(history)
      const newHistory = history == null ? [count] : [...history, count] /* tracks count history */
      history == null ? setHistory([]) : setHistory(newHistory) /* updates count history is history is not null*/
      localStorage.setItem("history", JSON.stringify(newHistory)) /* saves count history into localStorage*/
    }, [count]
  )

  return (
    <>
      <p>{count}</p> {/* displays current count */}
        <button onClick={increment}>increment</button> {/* increases count by 1 */}
        <button onClick={decrement}>decrement</button> {/* decreases count by 1 */}
      <Dashboard history={history} setHistory={setHistory} />
    </>
  )
}

export default App
