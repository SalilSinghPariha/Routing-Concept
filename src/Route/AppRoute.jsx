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
import Login from '../Pages/Auth/Login';
import Customer from '../Pages/Customer/CustomerPortal';
import Admin from '../Pages/Admin/AdminPortal';
import ProtectedRoute from './ProtectedRoute';
import RoleRoute from './RoleRoute';
function AppRouter(){

    return(
        <Routes>
            <Route path="/" element={<Home/>}/>
            <Route path="/contact" element={<Contact/>}/>
             <Route path="/Login" element={<Login/>}/>
              <Route path="/Customer" element={
                <RoleRoute allowedRole={["Customer"]}><Customer/>
                </RoleRoute>}/>
               <Route path="/Admin" element={
                <RoleRoute allowedRole={["admin"]}><Admin/>
                </RoleRoute>}/>
            {/* <Route path="/products1" element={<ProductList/>}/> */}
             <Route path="/products" element={<ProductLayout/>}>
                <Route index element={<AllProducts/>}/>
                <Route path="Electronic" element={<Electronic/>}/>
                <Route path="Book" element={<Book/>}/>
                <Route path="Clothing" element={<Clothing/>}/>
             </Route>
             <Route path="/products/item/:id" element={
                <ProtectedRoute>
                    <ProductDetails/>
                    </ProtectedRoute>}/>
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

// here we have implemented protected route so that se not loggedin then
//  he/she won't able to aaccess that page 
// here we are passing productdetails as childern to protectd route which later implmented in protectedRoute.jsx