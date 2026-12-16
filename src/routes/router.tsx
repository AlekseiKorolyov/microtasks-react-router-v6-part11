import {Error404} from "../components/pages/Error404";
import {App} from "../App";
import {createBrowserRouter, Navigate, Outlet, RouteObject} from "react-router-dom";
import {Adidas} from "../components/pages/Adidas";
import {Puma} from "../components/pages/Puma.tsx";
import {Abibas} from "../components/pages/Abibas.tsx";
import {Prices} from "../components/pages/Prices.tsx";
import {Model} from "../components/pages/Model.tsx";
import {ProtectedPage} from "../components/pages/ProtectedPage.tsx";
import {Login} from "../components/pages/Login.tsx";

const PATH = {
  ADIDAS: '/adidas',
  PUMA: '/puma',
  ABIBAS: '/abibas',
  PRICES: '/prices',
  MODEL: '/:model/:id',
  PROTECTED: '/protectedpage',
  ERROR: '/error',
  LOGIN: '/login',

} as const

const publicRoutes: RouteObject[] = [
  { path: '/', element: <Navigate to={PATH.ADIDAS}/> },
  { path: PATH.ADIDAS, element: <Adidas/> },
  { path: PATH.PUMA, element: <Puma/> },
  { path: PATH.ABIBAS, element: <Abibas/> },
  { path: PATH.PRICES, element: <Prices/> },
  { path: PATH.MODEL, element: <Model/> },
  { path: PATH.ERROR, element: <Error404/> },
  { path: PATH.LOGIN, element: <Login/> },
]
const privateRoutes: RouteObject[] = [
  { path: PATH.PROTECTED, element: <ProtectedPage/>},
]

export const PrivateRoutes = () => {
  const isAuth = true
    return isAuth ? <Outlet /> : <Navigate to={'/Login'}/>
};


export const router = createBrowserRouter([
  {
    path: "/",
    element: <App/>,
    errorElement: <Navigate to={PATH.ERROR} />,
    children: [
      { element: < PrivateRoutes />, children: privateRoutes},
        ...publicRoutes,
    ],
  },
]);


//-----------------------------------------------

// import {Error404} from "../components/pages/Error404";
// import {App} from "../App";
// import {createBrowserRouter, Navigate} from "react-router-dom";
// import {Adidas} from "../components/pages/Adidas";
// import {Puma} from "../components/pages/Puma.tsx";
// import {Abibas} from "../components/pages/Abibas.tsx";
// import {Prices} from "../components/pages/Prices.tsx";
// import {Model} from "../components/pages/Model.tsx";
// import {ProtectedPage} from "../components/pages/ProtectedPage.tsx";
// import {ProtectedRoute} from "./ProtectedRoute.tsx";
// import {Login} from "../components/pages/Login.tsx";
//
// const PATH = {
//   ADIDAS: '/adidas',
//   PUMA: '/puma',
//   ABIBAS: '/abibas',
//   PRICES: '/prices',
//   MODEL: '/:model/:id',
//   PROTECTED: '/protectedpage',
//   ERROR: '/error',
//   LOGIN: '/login',
//
// } as const
//
//
// export const router = createBrowserRouter([
//   {
//     path: "/",
//     element: <App/>,
//     errorElement: <Navigate to={PATH.ERROR} />,
//     children: [
//       { path: PATH.ADIDAS, element: (<Adidas/>) },
//       { path: PATH.PUMA, element: (<Puma/>) },
//       { path: PATH.ABIBAS, element: (<Abibas/>) },
//       { path: PATH.PRICES, element: (<Prices/>) },
//       { path: PATH.MODEL, element: <Model/> },
//       { path: PATH.PROTECTED, element: <ProtectedRoute><ProtectedPage/></ProtectedRoute>},
//       { path: PATH.ERROR, element: <Error404/> },
//       { path: PATH.LOGIN, element: <Login/> },
//     ],
//   },
// ]);

