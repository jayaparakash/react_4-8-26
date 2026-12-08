import React from 'react'
import Cards from './Cards'
import { products } from '../../Uitls/dataprops'

export default function PropsCards() {
  return (
    <div className='my-5'>
    <div className="row justify-center-center">
          {

        products.map(item=>
              
        <Cards
            id={item.id}
                title={item.title}
                img={item.image}
                desc={item.description}
                price={item.price}
        
        />
        )

      }
    </div>

    </div>
  )
}
