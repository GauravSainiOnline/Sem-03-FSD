import React from 'react'

export const Circle = () => {
    const circle = {
        backgroundColor: 'white',
        width: '15px',
        height: '15px',
        borderRadius: '10px',
    }
    return (
        <>
            <p style={circle}></p>
        </>
    )
}
