import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom";


import Booking from "./pages/Booking";
import BookingSuccess from "./pages/BookingSuccess";
import PaymentSuccess from "./pages/PaymentSuccess";
import PaymentSuccessStripe from "./pages/PaymentSuccessStripe";

import PaymentCancel from "./pages/PaymentCancel";
import DispatcherDashboard from "./pages/DispatcherDashboard";
import Login from "./pages/Login";
import Home from "./pages/Home";
import About from "./pages/About";
import HowItWorks from "./pages/Home";
import CompleteTrip from "./pages/CompleteTrip";
import Payment from "./pages/Payment";
import {
 NotificationProvider
} from "./context/NotificationContext";


export default function App() {


  return (
  <NotificationProvider>

    <BrowserRouter>

      <Routes>

         <Route
          path="/"
          element={<Home />}
        />

         <Route
          path="/About"
          element={<About />}
        />
        <Route
          path="/HowItWorks"
          element={<HowItWorks />}
        />

        <Route
          path="/payment/:bookingId"
          element={<Payment />}
        />


        <Route
          path="/Booking"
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
          path="/PaymentSuccessStripe"
          element={<PaymentSuccessStripe />}
        />


        <Route
          path="/payment-cancel"
          element={<PaymentCancel />}
        />

        <Route
          path="/login"
          element={<Login />}
        />


        <Route
          path="/dispatcher"
          element={<DispatcherDashboard />}
        />

        <Route
          path="/complete-trip/:token"
          element={
          <CompleteTrip />}
          />


      </Routes>


    </BrowserRouter>
  </NotificationProvider>


  );

}