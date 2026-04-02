import { useState } from 'react'
import UseStateComponent from './components/use-state-component'

const App = () => {
  console.log('Parent rendered')
  const [state, setState] = useState({
    name: '',
    second_name: '',
    age: 0,
  })

  const onIncrementAge = () => {
    // let newAge = state.age + 1
    // state.age = newAge
    // console.log(state)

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
