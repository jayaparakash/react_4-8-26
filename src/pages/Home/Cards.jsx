import React from 'react'

export default function Cards({title,desc,price,img}) {
  return (
    <div className='col-sm-12 col-lg-4 col-md-4' >
      <div className="card" style={{width: '18rem'}}>
  <img src={img} className="card-img-top" alt="..." />
  <div className="card-body">
    <h5 className="card-title">{title}</h5>
    <p className="card-text">{desc}</p>
    <mark>price:{price}</mark>
  </div>
</div>
    </div>
  )
}
