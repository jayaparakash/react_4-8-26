import {  Route, Routes } from 'react-router-dom'
import Home from '../pages/Home/Home'
import { Products } from '../pages/products/Products'
import { Blog } from '../pages/blog/Blog'
import { Cart } from '../pages/cart/Cart'
import { SinglePageProduct } from '../features/ProductsData/SinglePageProduct'
import { Form } from '../pages/form/Form'
export default function Routerapp() {

    let myroutes = [
        {path:'/' ,element:<Home />},
        {path:'/products' , element:<Products />},
         {path:'/products/:id', element:<SinglePageProduct />},
        {path:'/blog' , element:<Blog />},
        {path:'/form',element:<Form />},
        {path:'/cart' , element:<Cart />}
    ]
  return (
    <div>
        <Routes>
            {
                myroutes.map(navi =>
                    <Route path={navi.path} element={navi.element} />
                )
            }

            {/* <Route path='/' element={<Home />} />
            <Route path='/products' element={<Products />} />
            <Route path='/blog'  element={<Blog />}/>
            <Route path='/cart' element={<Cart />} /> */}
        </Routes>     
    </div>
  )
}


  {/* 
            state
                which stores  interal dynamic data about the component
                    which managed the component
                    state is a mutable
                        (we can create a state we can update )

                state => varibale = store the data
                setState => which fun that updates the state

            state vs props
                which is mutable can modifyed 
                which is container that stores a data
                state can created and it can be updated
                
                props
                     which is immutable cannot be modifyed
                     props process of sharing the data


            virtual DOM

                    {
            
                    what is virtual DOM
                            which is copy of real dom which will not effect page if the the data is update 
                    diff b/w virtual DOm and Real DOM
                    what is old / new virtual Dom
                    what is mean by reconcilation , diffing algoritham
        
                    }


            REACT-RouterDOM (exteranl Package)

                    which is known react routing library which helps to navigate page to page with effect the whole application

                        install 
                            npm i react-router-dom

                    <BrowserRouter></BrowserRouter> => magical sage 
                            which enables the client routing 

                    <Routes></Routes>   => commander 
                                which is container it stores all the individual Route

                    <Route path='/endpointName' element={home}/> => solider
                        |
                        attributes => 

                            which helps to navigate to component based on the path and clientside routing 
                                once the path is matched it nagivate to the compoent

                    
                    <Link to=''></Link> => horse chorit
                            link is modren way using inplace of anchor tag 

                    <a></a> => bullkcart





                     useParams

                        which is external router-dom hooks
                        which helps to access daynamic parameter
                        dynamic routing 
                    single page product 


































                    external hooks
                        useParams
                        useNaigate
                        useLocation

                        https://www.flipkart.com/
                        baseurl

                       https://www.netflix.com/browse 
         https://www.netflix.com => base url

         https://www.netflix.com/browse/genre/83 

         browse => static keyword

         genre/83 => endpoint
        
        */}

        {/* <a href=""></a> */}

