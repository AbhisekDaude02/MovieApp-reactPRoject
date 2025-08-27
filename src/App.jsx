import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { Home } from "./Pages/Home";
import { About } from "./Pages/About";
import MovieApp from "./Pages/Movie";
import { Contact } from "./Pages/Contact";
import { AppLayout } from "./Component/layout/AppLyaout";
import { ErrorPage } from "./Pages/ErrorPage";

export const App = () => {
  // ! This the syntax for creating router like Home ,about,Contact and many more pages
  const router = createBrowserRouter([

    {
      path:"/",
      element:<AppLayout/>,
      errorElement:<ErrorPage/>,
      children:[
          {
      // ! this is the path or url
      path: "/",
      //! This is the component we want to call when we reach the path above
      element: <Home />,
    },

    {
      path: "/about",
      element: <About />,
    },

    {
      path: "/movie",
      element: <MovieApp />,
    },

    {
      path: "/contact",
      element: <Contact />,
    },
      ]
    }

  ]);

  // //! Old way to make router
  // const router = createBrowserRouter(
  //   //! This the function to make route

  //   createRoutesFromChildren(
  //     <Route>
  //       <Route path="/" element={<Home />} />
  //       <Route path="/about" element={<About />} />
  //       <Route path="/movie" element={<Movie />} />
  //       <Route path="/contact" element={<Contact />} />
  //     </Route>
  //   )
  // );

  return <RouterProvider router={router} />;
};
