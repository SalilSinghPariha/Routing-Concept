import { Navigate , useLocation} from "react-router-dom"
import { getAuthUser , hasRoleAny} from "../Utility/AuthUtility"
function RoleRoute({children, allowedRole})
{
    const location = useLocation()
       const{isAuthenticated,currentUser} = getAuthUser()
       if(!isAuthenticated)
       {
        return <Navigate to={"/Login"} state={{form:location}}/>

       }

       if(!hasRoleAny(allowedRole)){
        return (
            <div style={{textAlign:"center", padding:"40px"}}>
                <h1> Access Denied</h1>
                <p>you don't aceess permission for this page</p>
                <p>your role is : <strong>{currentUser?.role}</strong></p>
                <p>Required role are: <strong>{allowedRole.join(",")}</strong></p>
                <button className="btn btn-secondary"
                onClick={()=>window.history.back()}>
                    Go Back
                </button>
            </div>
        )
       }
       return children
}

export default RoleRoute

// here we have used on go button click window.history.back which is like navigate(-1) for 
// that we need to navigate right but here if we use window.history then this also do same