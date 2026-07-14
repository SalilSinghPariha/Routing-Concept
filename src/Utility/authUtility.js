let isAuthenticated= false 
let currentUser=null

try{
    const storeAuth = sessionStorage.getItem("DemoAuth")
    if(storeAuth)
    {
        const authData= JSON.parse(storeAuth)
        isAuthenticated= authData.isAuthenticated
        currentUser= authData.currentUser
    }

}
catch(e){
    console.log("No stored Auth data")
}

function getAuthUser(){
    return {isAuthenticated,currentUser}

}

function setAuthUser(auth ,user=null)
{
    isAuthenticated=auth
    currentUser=user
    
    try{
        // sessio storage is browser side storage so it will come under application
        //  then session storage so we should not store any password or security related option
//         like we can get all these value set in session Storage
//         {
//     "isAuthenticated": true,
//     "currentUser": {
//         "email": "admin@test.com",
//         "name": "Admin user",
//         "role": "admin"
//     }
// }
        sessionStorage.setItem("DemoAuth", JSON.stringify({isAuthenticated,currentUser}))

    }
    catch(e){
        console.log("Could not save Auth state")

    }

}

function hasRole(role){
    return currentUser?.role===role
}

function hasRoleAny(roles)
{
    return roles.includes(currentUser.role)
}

function logout()
{
    setAuthUser(false,null)
    try{
        sessionStorage.removeItem("DemoAuth")
    }
    catch(e){
        console.log("could not clear Auth Data")
    }
}
export {setAuthUser, getAuthUser, hasRole,hasRoleAny,logout}