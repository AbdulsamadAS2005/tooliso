import React from 'react'

export default function Works(props) {
  return (
    <div className="fir">
      <div className="jabay">
        <div className="digit">
          <h1>{props.digit}</h1>
        </div>
        <h1>{props.heading}</h1>
        <p>{props.para}</p>
      </div>
    </div>
  )
}
