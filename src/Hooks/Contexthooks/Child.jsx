import { useContext } from "react"
import { SubChild } from "./Subchild"
import { ContextData } from "./Parent"

export const Child = ()=>{

    let renderProducts = useContext(ContextData)
  
    
    return(
        <>
            {

            renderProducts.map(item =>
                <div className="card" style={{width: "18rem"}}>
  <img src={item.img} className="card-img-top" alt="..." />
  <div className="card-body">
    <h5 className="card-title">{item.title}</h5>
    <p className="card-text">{item.description}</p>
    <a href="#" className="btn btn-primary">{item.price}</a>
  </div>
</div>
            )

            }
        </>
    )
}