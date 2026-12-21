import { ProductsList } from "../../features/ProductsData/ProductsList"

export const Products = ()=>{
    return(
        <>
        <center>
            <h1>This is products Page</h1>

            <ProductsList />

        {/* 
            Lifecyclemethods in react 

            mounting phase
                    when ever we run the application it renders the intial data which is mount
            updating phase
                    when ever we update data (clicking btn) is known as updating phase
            unmounting phase
                    were the data will stoped 

                    class components
                        it will be 
                            mounting phase
                                constructor
                                staticStateGetDerivedFromProps
                                render()
                                componentDidMount()
                            updatuing Phase
                                constructor
                                staticStateGetDerivedFromProps
                                getSnapShotBeforeUpdate
                                shouldComponentUpdate
                                render()
                                componentDidUpdate()
                            unmounting phase
                                componentUnMount()
        
                    functionComponent
                        hooks   
                            useState()
                            useEffect()

                        api's 
                        fetch
                        async & await
                        json
                        destructuring
                        map

                     useEffect()

                     which handle side-effects to the page
                        useEffect(()=>{

                        },[])
                        
                            without dependence it runs to infinte loop
                            [] => empty dependency it runs atleast one time
                            [single] => it runs when u hits the api
                            [one,two] => if there is any page resize 
                         


        */}

        </center>
        </>
    )
}