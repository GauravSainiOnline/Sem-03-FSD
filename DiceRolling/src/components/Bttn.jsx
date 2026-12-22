import React from 'react'

export const Bttn = ({ getNumber }) => {
    const diceRollBtn = {
        backgroundColor: 'purple',
        width: '10vw',
        height: '30px',
        borderRadius: '10px',
        border: 'none',
        color: 'white',
        fontSize: '20px'
    }
    return (
        <>
            <div>
                <button style={diceRollBtn} onClick={getNumber}>Roll Dice</button>
            </div>
        </>
    )
}
