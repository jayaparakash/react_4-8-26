import { useEffect, useState } from "react";
import { useParams } from "react-router-dom"

export const SinglePageProduct = ()=>{

    let[sProduct,setSProduct] = useState({})
    let {id} = useParams()
    console.log(id);
    useEffect(()=>{
        async function dataApi() {
            let products = await fetch(`https://dummyjson.com/products/${id}`)
            let data = await products.json()
            console.log(data);
            setSProduct(data)
        }
dataApi()
    },[])
    return(
        <>
        <div className="container">
            <div className="row my-5 shadow">
                <div className="col-6 ">
                    <img src={sProduct.thumbnail} alt="" />
                </div>
                <div className="col-6">
                    <h2>{sProduct.title}</h2>
                    <p>{sProduct.description}</p>
                    <b>{sProduct.price}</b>
                    <br />
                    <mark>{sProduct.rating}</mark>
                    <br /> <br />
                    <button className="btn btn-primary">Add to Cart</button>
                </div>
            </div>
        </div>
        </>
    )
}
