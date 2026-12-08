import Carousel from "../../components/Carousel"
import Accordin from "./Accordin"
import PropsCards from "./PropsCards"
import Scrollspy from "./Scrollspy"
import Testimonial from "./Testimonial"


const Home = () => {



    return (
        <>

 <div className="container my-3">
           {/* carousel */}
        <Carousel />

        {/* cards */}
        <PropsCards /> 


         {/* Accrodin */}
        <Accordin />


        {/* testimonial */}

<Testimonial />
        {/* scrollspy */}
        <Scrollspy />

 </div>
        </>
    )
}

export default Home
