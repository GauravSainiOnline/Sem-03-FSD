import React from 'react'
import head from '../assets/head_img.jpg'
import tail from '../assets/tail_img.jpg'

export const Coin = ({ value }) => {

  const imgg = {
    width: '100px',
    height: '100px'
  }
  return (
    <>
      <div >
        {value == 0 ? <img style={imgg} src={head} alt="" /> : <img style={imgg} src={tail} alt="" />}
      </div>
    </>
  )
}
