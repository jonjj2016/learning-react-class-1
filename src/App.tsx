import { useState } from 'react'

const App = () => {
  console.log('Parent rendered')
  const [state, setState] = useState({
    name: '',
    second_name: '',
    age: 0,
  })

  const onIncrementAge = () => {
    setState({ ...state, age: state.age + 1 })
  }

  return (
    <div
      style={{
        padding: '32px',
        border: '1px solid red',
      }}
    >
      <h1>Age {state.age} </h1>

      <button onClick={onIncrementAge}>Increment Age</button>
    </div>
  )
}

export default App
