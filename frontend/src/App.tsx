import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom";


import Booking from "./pages/Booking";
import BookingSuccess from "./pages/BookingSuccess";
import PaymentSuccess from "./pages/PaymentSuccess";
import PaymentCancel from "./pages/PaymentCancel";
import DispatcherDashboard from "./pages/DispatcherDashboard";
import Login from "./pages/Login";


export default function App() {


  return (

    <BrowserRouter>


      <Routes>


        <Route
          path="/"
          element={<Booking />}
        />


        <Route
          path="/booking-success/:id"
          element={<BookingSuccess />}
        />


        <Route
          path="/payment-success"
          element={<PaymentSuccess />}
        />


        <Route
          path="/payment-cancel"
          element={<PaymentCancel />}
        />

        <Route
          path="/dispatcher"
          element={<DispatcherDashboard />}
        />

        <Route
          path="/login"
          element={<Login />}
        />


        <Route
          path="/dispatcher"
          element={<DispatcherDashboard />}
        />


      </Routes>


    </BrowserRouter>

  );

}