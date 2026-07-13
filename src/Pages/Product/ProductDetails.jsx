import { allProducts } from "../../data/product"
import { Link, useParams , useNavigate} from "react-router-dom"
function ProductDetails()
{
    const {id} = useParams()
    const navigate = useNavigate()
    const product = allProducts.find((p)=>p.id==parseInt(id))
    if(!product)
    {
        return(
        <div className="m-3 p-3 border">
            <h1>Product Not Found</h1>
            <p> Product with id {id} does not exist.</p>
            <Link to="/products" className="btn btn-outline-success my-2">
            Back to Products
            </Link>
        </div>)
    }

    return (
        <div className="m-3 p-3 border"> 
         <button onClick={()=>navigate(-1)}
          className="btn btn-outline-success my-2">
            Back to Products
            </button>
           <h1>{product.name}</h1>
           <p>Price: {product.price}</p>
           <p> Dynamic route with id: {id}</p>
        </div>
    )
}

export default ProductDetails

// here i have used onClick={()=>navigate(-1)} which means usenavigation if select any 
// category the coe back then it won;t go to index page it shold come with smae 
// categpry page for better UI hence we have this so using navigation 
// we can achieve this in simpler way 