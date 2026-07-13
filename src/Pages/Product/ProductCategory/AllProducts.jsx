import ProductList from "../ProductList"

function AllProducts()
{
    return(
        <div>
           <ProductList filterType="all" Title="All Products"
           Description="complete Product catalog"/>
        </div>
    )    
}

export default AllProducts