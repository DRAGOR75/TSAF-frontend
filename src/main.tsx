/** @format */
import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";

import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import AppRoutes from "./Router";
import Login from "./features/login";
import {AuthProvider  } from "./features/hooks/AuthContext";
import Loader from "./components/Loder";
import { MonthlyFilterProvider } from "./features/hooks/UseMonthlyFilter";
import { LoadingProvider } from "./features/hooks/LodingContext";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <AuthProvider>
      <MonthlyFilterProvider>
        <LoadingProvider>
          <Router>
            <React.Suspense fallback={<Loader />}>
              <Routes>
                <Route path='/login' element={<Login />} />
                <Route path='/*' element={<AppRoutes />} />
              </Routes>
            </React.Suspense>
          </Router>
        </LoadingProvider>
      </MonthlyFilterProvider>
    </AuthProvider>
  </React.StrictMode>
);