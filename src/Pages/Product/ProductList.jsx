import { allProducts } from "../../data/product"
import { Link } from "react-router-dom"
// React does not pass props as separate parameters.
// It passes one object containing all props. hence need to give like {} as one object

function ProductList({filterType , Title, Description})
{
    const getfilteredProduct = () =>{
      if(filterType=="all")
      {
        return allProducts
      }
    
      return allProducts.filter((p)=>p.category==filterType)
    }
    return (
        <div className="py-2">
         <h2> {Title}</h2>
         <p>{Description}</p>
         <div className="mt-3">
           {getfilteredProduct().map((product)=>(
           <div key={product.id} className="rounded border p-3 mb-3">
             <h3> {product.name}</h3>
             <p> {product.price}</p>
             <p>{product.category}</p>
              <Link
               to={`/products/item/${product.id}`} 
              className="btn btn-outline-success">
              View Details
              </Link>
           </div>
           ))}
         </div>
        </div>
    )
}

export default ProductList