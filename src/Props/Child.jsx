export const Child = ({id,title,img,desc,price})=>{
   
    return(
        <>
<div className="card" style={{width: '18rem'}}>
  <img src="..." className="card-img-top" alt="..." />
  <div className="card-body">
    <h5 className="card-title">{title}</h5>
    <p className="card-text">{desc}</p>
    <mark>price:{price}</mark>
  </div>
</div>
        </>
    )
}