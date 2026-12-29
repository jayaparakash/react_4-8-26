import { createContext } from "react"
import { Child } from "./Child"
import { products } from "../../Uitls/dataprops"

export const ContextData = createContext()

export const Parent = ()=>{
  
    return(
        <>
            <center>
                <h1>This is Parent component </h1>
                
        <ContextData.Provider value={products}>
            <Child />
        </ContextData.Provider>

            

                {/* useContext  */}
                    {/*
                     which is replacement of propdrilling 
                    createContext
                    provider value={}
                    useContext 
                    */}
    {/* 

        for small scale apps props
                    props
        intermediary apps 
                context
        largescale apps 
                redux

        
    
    
    */}


            </center>
        </>
    )
}