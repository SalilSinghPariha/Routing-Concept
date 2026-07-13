import { NavLink, Outlet } from "react-router-dom"

// outlet hook is the placeholder component and it will tell where to render to component
// render the matching child route of parent route and return nothing if no chile route match

// there is importance concept called end with navlink so since if we are using nested routing
//  and based on index page since that idex page so it wil be made active in ui so for that
//  we use this end then it wll treat like 
// if there is child route then toggle that or else if not then toggle index oage of nested routing

// here we will be using absolute rout like /product/books which is best option since 
// we had relative route concept alos where we can give product/books but 
// soimeimt it will messed up and caue url mismatch issue and we get page not found issue
function ProductLayout()
{
    return(
        <div className="container-fluid">
            <div className="row">
                <div className="col12">
                    <h1 className="mb-3">
                        Product
                    </h1>
                    <p>Browse our complete product catalog</p>
                    <nav className="mb-3 border rounded">
                        <div className="p-3">
                            <div className="d-flex gap-2 flex-wrap">
                                 <NavLink to="/products" end className="btn btn-outline-success">
                                    All Products
                                 </NavLink>
                                  <NavLink to="/products/Electronic" className="btn btn-outline-success">
                                    Electronic
                                 </NavLink>
                                  <NavLink to="/products/Book" className="btn btn-outline-success">
                                    Book
                                 </NavLink>
                                  <NavLink to="/products/Clothing" className="btn btn-outline-success">
                                    Clothing
                                 </NavLink>
                            </div>
                        </div>
                    </nav>
                    <Outlet/>
                </div>

            </div>
            
        </div>
    )    
}

export default ProductLayout