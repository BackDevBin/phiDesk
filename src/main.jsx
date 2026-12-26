
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";

import {
  createBrowserRouter,
  RouterProvider
} from "react-router-dom";

import App from "./App.jsx";
import TermsAndConditions from "./component/TermsAndConditions/TermsAndConditions.jsx";
import PrivacyPolicy from "./component/PrivacyPolicy/PrivacyPolicy.jsx";
import About from "./component/About/About.jsx";
import VirtualPage from "./component/ServicePage/VirtualPage/VirtualPage.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        path: "terms-and-conditions",
        element: <TermsAndConditions />
      },

       {
        path: "/privacy-policy",
        element: <PrivacyPolicy />
      },
      {
        path: "/about",
        element: <About />
      },{
     path: "/virtual-assistant",
    element: <VirtualPage></VirtualPage>,

  }

      
    ]
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);
