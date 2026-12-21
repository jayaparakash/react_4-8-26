import { useState } from "react"

import './styles.css'


// import img from '../assets/nature.jpg'
// const img = new URL('../assets/nature.jpg',import.meta.url).href


export const Child = ()=>{

  // relative path
  // absolute path
  // img importing from assets dynamically
  // new Url importing dynamic images
  // backgroundImage


    return(
        <>
        

<div class="card" style={{width: "18rem"}}>
  <img src={img} class="card-img-top" alt="..."/>
  <div class="card-body">
    <h5 class="card-title">Card title</h5>
    <p class="card-text">Some quick example text to build on the card title and make up the bulk of the card’s content.</p>
    <a href="#" class="btn btn-primary">Go somewhere</a>
  </div>
</div>

 
        </>
    )
}