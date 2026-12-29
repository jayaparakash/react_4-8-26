import { useState } from "react"
import { useNavigate } from "react-router-dom"

export const SignUp = () => {

    let navigateLoc = useNavigate()

    // let [name, setName] = useState('')
    // let [email, setEmail] = useState('')
    // let [password, setPassword] = useState('')
    // let [number, setNumber] = useState('')

    // let [errName, setErrName] = useState('')
    // let [errPass, setErrPass] = useState('')
    // let [errEmail, setErrEmail] = useState('')
    // let [errmob, setErrMob] = useState('')

    let [form,setForm] = useState({
        name:'',
        email:'',
        password:'',
        number:'' 
    })



    function handle(e) {

        let {name,value} = e.target

        setForm((prev)=> {
            (console.log( {...prev, [name]:value}))
            return {...prev, [name]:value}

        })

    }


    let namepatt = /^[A-Z][a-z]{5,8}$/
    let passpatt = /^[A-Za-z0-9]{5,8}$/
    let emailpatt   = /^[A-Za-z0-9+_-]+@[A-Za-z0-9+_-]+.[A-Za-z]{2,}$/
    let numpatt = /^[6-9][0-9]{9}$/

    let [message,setMessage] = useState('')

    function handleChange() {
        if (!name || !password || !email|| !number){
            return setMessage("Invalid fill the box")
        } 

        if (!namepatt.test(name)) {
            return (setMessage(`userName ${name} is invalid`))
        }

          if (!passpatt.test(password)) {
            return (setMessage(` password ${password} is invalid`))
        }

          if (!emailpatt.test(email)) {
            return (setMessage(`email ${email} is invalid`))
        }

          if (!numpatt.test(number)) {
            return (setMessage(`number ${number} is invalid`))
        }
      
        setTimeout(()=>{
            navigateLoc('/')
        },1000)

        // if (name.length<=0) {
        //     setErrName('Kindly fill the userName input feild')
        // } else {
        //     setErrName('')
        // }

        // if (password.length<=0) {
        //     setErrPass('kindly fill the password input feild')
        // } else {
        //     setErrPass('')
        // }

        // if (email.length<=0) {
        //     setErrEmail('kindly fill the email input felid')
        // } else {
        //     setErrEmail('')
        // }

        // if (number.length <= 0) {
        //     setErrMob('Kindly enter mobile Nubmer')
        // } else {
        //     setErrMob('')
        // }

    }







    return (
        <>
            <div className="col-md-10 col-lg-6 col-xl-5 order-2 order-lg-1">

                <p className="text-center h1 fw-bold mb-5 mx-1 mx-md-4 mt-4">Sign up</p>

                <form className="mx-1 mx-md-4">

                    <div className="d-flex flex-row align-items-center mb-4">
                        <i className="fas fa-user fa-lg me-3 fa-fw"></i>
                        <div data-mdb-input-init className="form-outline flex-fill mb-0">
                            <label className="form-label" for="form3Example1c" >Your Name</label>
                            <input type="text" id="form3Example1c" className="form-control" name='name' value={form.name}  onChange={handle}/>
                            {/* <b className="text-danger">{message}</b> */}
                        </div>
                    </div>

                    <div className="d-flex flex-row align-items-center mb-4">
                        <i className="fas fa-envelope fa-lg me-3 fa-fw"></i>
                        <div data-mdb-input-init className="form-outline flex-fill mb-0">
                            <label className="form-label" for="form3Example3c">Your Email</label>
                            <input type="email" id="form3Example3c" className="form-control" name='email' value={form.email} onChange={handle} />
                            {/* <b className="text-danger">{message}</b> */}

                        </div>
                    </div>

                    <div className="d-flex flex-row align-items-center mb-4">
                        <i className="fas fa-lock fa-lg me-3 fa-fw"></i>
                        <div data-mdb-input-init className="form-outline flex-fill mb-0">
                            <label className="form-label" for="form3Example4c">Password</label>
                            <input type="password" id="form3Example4c" className="form-control" name='password' value={form.password} onChange={handle}/>
                            {/* <b className="text-danger">{message}</b> */}
   
                     </div>
                    </div>

                    <div className="d-flex flex-row align-items-center mb-4">
                        <i className="fas fa-key fa-lg me-3 fa-fw"></i>
                        <div data-mdb-input-init className="form-outline flex-fill mb-0">
                            <label className="form-label" for="form3Example4cd">MobileNumber</label>
                            <input type="text" id="form3Example4cd" className="form-control" name='number' value={form.number} onChange={handle} />
                           
                        </div>
                    </div>


<div className="alert">
     <b className="text-danger">{message}</b>
</div>

                    <div className="d-flex justify-content-center mx-4 mb-3 mb-lg-4">
                        <button type="button" data-mdb-button-init data-mdb-ripple-init className="btn btn-primary btn-lg"
                        onClick={(e)=>handleChange(e)}
                        >Register</button>
                    </div>

                </form>


                {/* <br />userName:{name}
                <br />password:{password}
                <br />email:{email}
                <br />number:{number} */}
            </div>
        </>
    )
}