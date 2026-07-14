import {  Navigate , useLocation} from "react-router-dom"
import { getAuthUser } from "../Utility/AuthUtility"

// here using useLocation hooks to redirect back to page form where we are have rediected to 
// login page since without this if we going to prpduct detials page and since it's protected to
//  so it will redirect to login page and once login then it will redirect to home page instead 
// of previous product details page for this we have uselocation hook which help use 
// to perform this task so here we will state={{Form:location}} to fetch the orignal location
//  before redirect then that location it will redirect to after login
function ProtectedRoute({children})
{
       const location = useLocation()
       const{isAuthenticated} = getAuthUser()
       if(!isAuthenticated)
       {
        return <Navigate to={"/Login"} state={{form:location}}/>

       }
       return children
}

export default ProtectedRoute