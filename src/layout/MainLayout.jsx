import image from '../assets/react.svg'
import { Link, NavLink, useNavigation } from 'react-router-dom'
import { useNavigate } from 'react-router-dom';
import { getAuthUser, logout,hasRole } from '../Utility/AuthUtility';

// here we are using href instead of Link component from react-router-dom.
// just to demonstrate that we can use href for navigation, but it will cause a full page reload.
// hence link component is preferred for navigation in react-router-dom.
//like below we have commented out the contact link which is using href, 
// and we can use Link component instead of href for navigation without full page reload.
{/* <a className="nav-link" href="/Contact">
            Contact
            </a> */}

// so we can use Link component from react-router-dom for navigation without full page reload,
// like below we have used Link component for navigation to contact page. 
// instead of href we have usee to to make navigation works

// instead of link if we use Navlink then current selection will be highlighted where as 
// if we use simple link then it won't get highlighted so making the changes 
// and navlink will add active class automatically

function MainLayout()
{
  const navigate = useNavigate()
  const {isAuthenticated,currentUser}= getAuthUser()
  const handleLogout = ()=>{
    logout()
    navigate("/")
    
  }

    return  (
    <nav className="navbar navbar-expand-lg bg-body-tertiary">
  <div className="container-fluid">
    <Link className="navbar-brand" to="/">
        <img src={image} alt="Logo" width="30" height="24" className="d-inline-block align-text-top"></img>
        </Link>
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon"></span>
    </button>
    <div className="collapse navbar-collapse" id="navbarSupportedContent">
      <ul className="navbar-nav me-auto mb-2 mb-lg-0">
        {/* <li className="nav-item">
          <NavLink className="nav-link active" aria-current="page" to="/">
            Home
            </NavLink>
        </li> */}
        <li className="nav-item">
          <NavLink className="nav-link" to="/Contact">
            Contact
          </NavLink>
        </li>

         <li className="nav-item">
          <NavLink className="nav-link" to="/products">
            Product List
          </NavLink>
        </li>
        {isAuthenticated && hasRole("admin") && (
         <li className="nav-item">
          <NavLink className="nav-link" to="/Admin">
           Admin
          </NavLink>
        </li>
        )}

        {isAuthenticated&&hasRole("Customer")&&
         (<li className="nav-item">
          <NavLink className="nav-link" to="/Customer">
            Customer
          </NavLink>
        </li>
        )}
      </ul>
      <div className="d-flex align-items-center gap-2">
        {isAuthenticated?(
          <> 
          <span 
          className="me-2 text-secondary small d-flex align-items-center">
             <i className="me-1 bi bi-person-circle"></i>
             Hello, {currentUser?.name}
          </span>
           <button  onClick= {handleLogout} 
           className="btn btn-outline-danger">
            Logout
          </button>
           </>
        ):
        ( <NavLink className="btn btn-primary" to="/Login">
            Login
          </NavLink>)}
        
      </div>
    </div>
  </div>
</nav>)
}

export default MainLayout;