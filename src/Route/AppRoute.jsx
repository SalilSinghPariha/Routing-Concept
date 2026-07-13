import {Routes, Route} from 'react-router-dom'
import Home from '../Pages/Home';
import Contact from '../Pages/Contact';
import NotFound from '../Pages/NotFound';
//import ProductList from '../Pages/Product/ProductList';
import ProductDetails from '../Pages/Product/ProductDetails';
import ProductLayout from '../layout/ProductLayout';
import AllProducts from '../Pages/Product/ProductCategory/AllProducts';
import Electronic from '../Pages/Product/ProductCategory/Electronic';
import Book from '../Pages/Product/ProductCategory/Book';
import Clothing from '../Pages/Product/ProductCategory/Clothing';
function AppRouter(){

    return(
        <Routes>
            <Route path="/" element={<Home/>}/>
            <Route path="/contact" element={<Contact/>}/>
            {/* <Route path="/products1" element={<ProductList/>}/> */}
             <Route path="/products" element={<ProductLayout/>}>
                <Route index element={<AllProducts/>}/>
                <Route path="Electronic" element={<Electronic/>}/>
                <Route path="Book" element={<Book/>}/>
                <Route path="Clothing" element={<Clothing/>}/>
             </Route>
             <Route path="/products/item/:id" element={<ProductDetails/>}/>
            <Route path="*" element={<NotFound/>}/>
        </Routes>
    );
}

export default AppRouter;

// Here we have created a simple routing setup using React Router. 
// The `Routes` component is used to define the different routes in our application.
//  Each `Route` component specifies a path and the corresponding 
// component to render when that path is accessed. 
// In this case, we have two routes: the root path ("/") which renders the `Home` component,
//  and the "/contact" path which renders the `Contact` component. 
// This allows users to navigate between the home page and the contact page of our application.