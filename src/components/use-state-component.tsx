import { useState } from 'react'
import Dashboard from './dashboard'
import MyBtn from './my-btn'

const ChildComponent = () => {
  const [state, setCounter] = useState({
    count: 0,
  })

  const myStyles = {
    border: '1px solid red',
  }

  console.log('Child rendered', state.count)
  return (
    <div style={myStyles}>
      <h1>Child App component {state.count}</h1>
      <Dashboard counter={state.count} />
      {/* <button
        onClick={() => {
          setCounter(counter + 1)
        }}
      >
        Increment
      </button> */}
      {/* <button onClick={() => setCounter(0)}>Reset</button> */}

      <MyBtn
        type="success"
        callback={() => setCounter({ count: state.count + 1 })}
        btnText="Increment"
      />
      <MyBtn callback={() => setCounter({ count: 0 })} btnText="Reset" />
      <MyBtn
        type="danger"
        callback={() => setCounter({ count: state.count - 1 })}
        btnText="Devrement"
      />

      {/* <button onClick={() => setCounter(counter - 1)}>Decrement</button> */}
    </div>
  )
}

export default ChildComponent
