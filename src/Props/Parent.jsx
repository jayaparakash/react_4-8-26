import React from 'react'
import { Child } from './Child'
import { products } from '../Uitls/dataprops'

const Parent = () => {
  return (
  <>
<center>
    <h1>This is Parent Component </h1>

  <div className="row">
      {
        products.map(item=>
            <Child 
                id={item.id}
                title={item.title}
                img={item.image}
                desc={item.description}
                price={item.price}
            />
        )    
    }
  </div>

    
</center>
  </>
  )
}

export default Parent



    {/* 
        props 
            props is known as properties in shorthand(props)
            which is mechnism of sharing / trafering data from
            the parent component to child component 

            child can only able recieve the data what ever from the parent 
            
            props (is immutable) => data cant be modifyed by the child
    
            props usage in realtime app is all about (10%)
            small scale appliciaiotn props 

            types of data we can share as props 
            number,string,boolen,array,objects,null,undefined
            
            pattrens
                default / standard props
                destructuring props(imp)
                propdirlling
                passing props child
                defaultprops
                callbackProps

        props usage in realtime app is all about (10%)
            small scale application props 
            intermediary apps useContext
            largescale application redux             
    
    */}