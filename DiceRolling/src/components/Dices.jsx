import React from 'react'

export const Dices = ({ Circle, number }) => {
  const dice = {
    width: '10vw',
    height: '20vh',
    backgroundColor: 'cornflowerblue',
    borderRadius: '10px',
    display: 'flex',
    justifyContent: 'center',
    alignItems : 'center'
  }

  const list = {
    listStyle: 'none',
    display: 'flex',
    flexDirection: 'row',
    flexWrap: 'wrap',
    width: '50px',
    justifyContent: 'space-evenly',
    gap: '5px'
  }

  return (
    <>
      <div style={dice}>
        <ul id='list' style={list}>
          {
            Array.from({ length: number }, (_, i) => {
              return <Circle />
            })
          }
        </ul>
      </div>
    </>
  )
}
