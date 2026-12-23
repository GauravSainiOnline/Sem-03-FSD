import React, { useState } from 'react'
import { Button } from './components/Button'
import { Coin } from './components/Coin';

export const App = () => {
  const [flips, setFlips] = useState(0);
  const [heads, setHeads] = useState(0);
  const [tails, setTails] = useState(0);


  const [coin, setCoin] = useState(0);

  const flipCoin = () => {
    const random = Math.floor(Math.random() * (1 + 1));
    setCoin(random);
    setFlips(flips + 1);
    coin == 0 ? setHeads(heads + 1) : setTails(tails + 1);
  }

  return (
    <>
      <h1>Let's flip a coin!</h1>
      <Coin value={coin} />
      <Button flipCoin={flipCoin} />
      <p>Out of {flips} flips, there have been {heads} heads and {tails} tails. </p>
    </>
  )
}
