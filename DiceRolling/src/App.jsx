import React, { useState } from 'react'
import { Dices } from './components/Dices'
import { Bttn } from './components/Bttn'
import { Circle } from './components/Circle'

export const App = () => {
    const [number, setNumber] = useState(1);
    const [num, setNum] = useState(1);

    const getNumber = () => {
        const randomOne = Math.floor(Math.random() * (6 - 1 + 1)) + 1;
        const randomTwo = Math.floor(Math.random() * (6 - 1 + 1)) + 1;
        setNumber(randomOne);
        setNum(randomTwo);
    }
    return (
        <>
            <Dices Circle={Circle} number={number} />
            <Dices Circle={Circle} number={num} />
            <Bttn getNumber={getNumber} />
        </>
    )
}
