import {
    BrowserRouter,
    Routes,
    Route,
    Navigate,
} from "react-router-dom";

import Login from "../pages/Login";
import OwnerRegister from "../pages/OwnerRegister";
import OwnerVerifyEmail from "../pages/OwnerVerifyEmail";

import OwnerLayout from "../layouts/OwnerLayout";

import OwnerDashboard from "../pages/owner/OwnerDashboard";
import Restaurants from "../pages/owner/Restaurants";
import AddRestaurant from "../pages/owner/AddRestaurant";
import Pricing from "../pages/owner/Pricing";


function AppRoutes() {

    return (
        <BrowserRouter>

            <Routes>

                {/* =========================
                    PUBLIC ROUTES
                ========================== */}

                <Route
                    path="/"
                    element={
                        <Navigate
                            to="/login"
                            replace
                        />
                    }
                />

                <Route
                    path="/login"
                    element={<Login />}
                />

                <Route
                    path="/owner/register"
                    element={<OwnerRegister />}
                />

                <Route
                    path="/owner/verify-email"
                    element={<OwnerVerifyEmail />}
                />

                <Route
                    path="/owner/pricing"
                    element={<Pricing />}
                />


                {/* =========================
                    OWNER ROUTES
                ========================== */}

                <Route
                    path="/owner"
                    element={<OwnerLayout />}
                >

                    {/* /owner → /owner/dashboard */}

                    <Route
                        index
                        element={
                            <Navigate
                                to="/owner/dashboard"
                                replace
                            />
                        }
                    />


                    {/* Dashboard */}

                    <Route
                        path="dashboard"
                        element={<OwnerDashboard />}
                    />


                    {/* Restaurants */}

                    <Route
                        path="restaurants"
                        element={<Restaurants />}
                    />


                    {/* Add Restaurant */}

                    <Route
                        path="restaurants/add"
                        element={<AddRestaurant />}
                    />


                    {/* Pricing */}

                    <Route
                        path="pricing"
                        element={<Pricing />}
                    />


                    {/* Profile */}

                    <Route
                        path="profile"
                        element={
                            <div className="p-8">
                                Profile
                            </div>
                        }
                    />

                </Route>


                {/* =========================
                    FALLBACK
                ========================== */}

                <Route
                    path="*"
                    element={
                        <Navigate
                            to="/login"
                            replace
                        />
                    }
                />

            </Routes>

        </BrowserRouter>
    );
}


export default AppRoutes;


// import {
//     BrowserRouter,
//     Routes,
//     Route,
//     Navigate,
// } from "react-router-dom";

// import Login from "../pages/Login";
// import OwnerRegister from "../pages/OwnerRegister";
// import OwnerVerifyEmail from "../pages/OwnerVerifyEmail";

// import OwnerLayout from "../layouts/OwnerLayout";

// import OwnerDashboard from "../pages/owner/OwnerDashboard";
// import Restaurants from "../pages/owner/Restaurants";
// import AddRestaurant from "../pages/owner/AddRestaurant";
// import Pricing from "../pages/owner/Pricing";


// function AppRoutes() {

//     return (

//         <BrowserRouter>

//             <Routes>

//                 {/* Public */}

//                 <Route
//                     path="/"
//                     element={
//                         <Navigate
//                             to="/login"
//                             replace
//                         />
//                     }
//                 />

//                 <Route
//                     path="/login"
//                     element={<Login />}
//                 />

//                 <Route
//                     path="/owner/register"
//                     element={<OwnerRegister />}
//                 />

//                 <Route
//                     path="/owner/verify-email"
//                     element={<OwnerVerifyEmail />}
//                 />


//                 {/* Owner */}

//                 <Route
//                     path="/owner"
//                     element={<OwnerLayout />}
//                 >

//                     <Route
//                         index
//                         element={
//                             <Navigate
//                                 to="/owner/dashboard"
//                                 replace
//                             />
//                         }
//                     />

//                     <Route
//                         path="dashboard"
//                         element={<OwnerDashboard />}
//                     />

//                     <Route
//                         path="restaurants"
//                         element={<Restaurants />}
//                     />

//                     <Route
//                         path="restaurants/add"
//                         element={<AddRestaurant />}
//                     />

//                     <Route
//                         path="pricing"
//                         element={<Pricing />}
//                     />

//                     <Route
//                         path="profile"
//                         element={
//                             <div className="p-8">
//                                 Profile
//                             </div>
//                         }
//                     />

//                 </Route>


//                 {/* Fallback */}

//                 <Route
//                     path="*"
//                     element={
//                         <Navigate
//                             to="/login"
//                             replace
//                         />
//                     }
//                 />

//             </Routes>

//         </BrowserRouter>
//     );
// }

// export default AppRoutes;