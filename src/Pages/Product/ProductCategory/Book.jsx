import ProductList from "../ProductList"

function Book()
{
    return(
        <div>
           <ProductList filterType="books" Title="Books"
           Description="Education and Programming Books" />
        </div>
    )    
}

export default Book