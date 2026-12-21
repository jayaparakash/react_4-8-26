
import Routerapp from "./AppRouter/Routerapp"
import Carousel from "./components/Carousel"
import Footer from "./components/Footer"
import { Header } from "./components/Header"
import { Blog } from "./pages/blog/Blog"
import { Cart } from "./pages/cart/Cart"
import Home from "./pages/Home/Home"
import { Products } from "./pages/products/Products"
import Parent from "./Props/Parent"

export const App = ()=>{
  return(
    <>

  <Header />
<Routerapp />
  <Footer />


    </>  
  )
}
















      {/* 
        what is transpiler / babel language 
        what is mean by 
              module => piece of logic were we can import and export it 
              component  => reuseable piece of UI import export UI
              function component 
                   
        what is jsx
        syntax of component
        what is fragments 
        bootstrap using with react
        resubale components
        folder structure
        styles react css
      */}


 // fragment will not includs as extra nodelist to the dom tree







 {/* 
        node-modules (actors colony) 
         which is  contianer it stores all the external packages 
        public ()
        were we can maintain the images ,icon, audios, vedio  

        src(heart of the react) movie script (app content)
           what ever we create and we display the in the browser it happens in the src folder
         >assets 
            maintain all the maintain the images ,icon, audios, vedio
          App.css
          index.css 
          main.jsx (which is directors calls)
            which is the first running file inthe react 
          app.jsx (hero the react)
            which is first renderfile 
        .gitignore (securtiy gaurd)
        .oxlintrc 
        index.html (spa)
        package.json (it is all about application data)
        packagelock.json
      */}