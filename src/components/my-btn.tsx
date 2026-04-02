import React from 'react'

const MyBtn = ({ callback, btnText, type }: any) => {
  const style = {
    backgroundColor:
      type === 'success' ? 'green' : type === 'danger' ? 'red' : 'gray',
    color: 'white',
    border: 'none',
    padding: '10px 20px',
    cursor: 'pointer',
  }
  return (
    <button style={style} onClick={callback}>
      {btnText}
    </button>
  )
}

export default MyBtn
