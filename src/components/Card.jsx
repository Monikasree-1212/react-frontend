import React from 'react'

function Card(props) {
  return (
   <>
   <div style={{border:"1px solid black"}}>
    <img src={props.img} alt="" />
    <p>Movie Name: {props.movie} </p>
     <p>Rating : {props.rating} </p>
   </div>
   </>
  )
}

export default Card