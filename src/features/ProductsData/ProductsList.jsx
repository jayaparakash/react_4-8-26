import { AnimatePresence,motion } from "framer-motion"
import { useEffect, useState } from "react"
import { Link } from "react-router-dom"

 const ProductsList = ()=>{
    let [product,setProduct] = useState([])
    let [search,setSearch] = useState('')
    let [categoryList,setCategoryList] = useState([])
    let [category,setCategory] = useState('')
    let [page,setPage] = useState(1)
    let [btn,setBtn] = useState(0)
    let totalproducts = 10;
    useEffect(()=>{
        async function dataApi() {
            let list = await fetch('https://dummyjson.com/products/category-list')
            let data = await list.json()
            // console.log(data);
            setCategoryList(data)                        
        }
        dataApi()
    },[])

    useEffect(()=>{
        async function Api() {
            let apiData ;
            if (category) {
                apiData = `https://dummyjson.com/products/category/${`category`}`
            } else if (search)  {
                apiData = `https://dummyjson.com/products/search?q=${search}`
            } else   {
                apiData = `https://dummyjson.com/products?limit=100`
            }
            let data = await fetch(apiData)
            let {products} = await data.json()
            console.log(products);
            setBtn(products.length)
            let pangination = products.slice((page-1)*totalproducts , page*totalproducts)
            setProduct(pangination)
        }
        Api()
    },[search,category,page])
    let btnview = Math.ceil(btn/totalproducts)

    let cardvarient = {
        visible:{opacity:1 ,y:0} ,
        hidden:{opacity:0 , y:50}
    }

    return(
        <>
        <div className="container">
            <div className="row my-5 justify-content-center">
                <div className="col-5">
                    <input type="text" className="form-control"
                    onChange={(e)=>{
                        setCategory('')
                        setSearch(e.target.value)
                        setPage(1)
                    }}
                    />
                    </div>
                <div className="col-5">
                        <select name="" id="" className="form-control text-center"
                            onChange={(e)=>{
                                setSearch('')
                                setCategory(e.target.value)
                                setPage(1)
                            }}
                        >
                            <option value="">SelectCategory</option>
                            {
                                categoryList.map((valuelist,i)=>
                                <option value={valuelist} key={i}>{valuelist}</option>
                                )
                            }
                        </select>
                    </div>
            </div>
            <div className="row">
             <AnimatePresence>
                   {
                    product.map((item , i) =>
                        <motion.div 
                        className="col-4"
                        key={item.id}
                        variants={cardvarient}
                        initial="hidden"
                        animate="visible"
                        exit={{opacity:0,y:-50}}
                        transition={{duration:2 , delay:i*0.5}}
                        >
                           <Link className="nav-link" to={`/products/${item.id}`}>
                            <div className="card" style={{height:'300px'}}>
                                <img width={'100%'} height={'150px'} src={item.thumbnail} alt="" />
                                <h2>{item.title}</h2>
                                <p>{item.description.length > 50 ? item.description.slice(0,50)+'...' : item.description}</p>
                            </div>
                           </Link>
                        </motion.div>
                    )
                }
             </AnimatePresence>
            </div>
        </div>

        <div className="row justify-content-evenly my-5" >
            {
                btnview > 0 && (
                    Array.from({length:btnview},(_,i)=>i+1).map(btn =>
                        <div className="col-1 btn btn-primary" onClick={()=>setPage(btn)}>{btn}</div>
                    )
                )
            }
        </div>

                     
        </>
    )
}

export default ProductsList 

// https://dummyjson.com/products

{/* 

    performance optimization 
        react lazyloading

        react.lazy 

        <suspense fallback={<>.....</>} >
        </suspense>


        which loads , that instead of loading whole applcaiton content , 
        components it will load when ever we want & when ever we visit page 

        framer-motion














                         api's 

                        useState
                        useEffect
                        fetch
                        async & await
                        json
                        destructuring
                        map

                        conditional rendering 
                            based on the condition what data needs to render in the viewport 
                        pangination
*/}



                