import { Component } from "react";

class ClassComp extends Component{

    constructor(){
        super()

        this.state={
            count:0
        }
    }

    INC(){
        this.setState({count:this.state.count+1})
    }

    DEC(){
        this.setState({count:this.state.count-1})
    }


    render(){
        return(
            <>
                <center>
                    <h1>Counter classComponent:{this.state.count}</h1>
                    <button className="btn btn-primary" onClick={()=>this.INC()}>INC</button>
                    <button className="btn btn-primary" onClick={()=>this.DEC()}>DEC</button>
                </center>
            </>
        )
    }
}

export default ClassComp