import { Routes, Route, Navigate } from "react-router-dom";
import Layout from "./components/Layout.jsx";

import Dashboard from "./pages/Dashboard.jsx";
import OffersList from "./pages/offers/OffersList.jsx";
import OfferForm from "./pages/offers/OfferForm.jsx";
import ProductionsList from "./pages/productions/ProductionsList.jsx";
import ProductionForm from "./pages/productions/ProductionForm.jsx";
import OrdersList from "./pages/orders/OrdersList.jsx";
import OrderForm from "./pages/orders/OrderForm.jsx";
import Simulate from "./pages/market/Simulate.jsx";
import PricesList from "./pages/prices/PricesList.jsx";
import Login from "./pages/auth/Login.jsx";

function PrivateRoute({ children }) {
  const token = localStorage.getItem("token");
  return token ? children : <Navigate to="/login" />;
}

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />

      <Route path="/" element={<PrivateRoute><Layout /></PrivateRoute>}>
        <Route index element={<Dashboard />} />
        <Route path="offers" element={<OffersList />} />
        <Route path="offers/new" element={<OfferForm />} />
        <Route path="offers/:id/edit" element={<OfferForm />} />

        <Route path="productions" element={<ProductionsList />} />
        <Route path="productions/new" element={<ProductionForm />} />
        <Route path="productions/:id/edit" element={<ProductionForm />} />

        <Route path="orders" element={<OrdersList />} />
        <Route path="orders/new" element={<OrderForm />} />

        <Route path="market/simulate" element={<Simulate />} />
        <Route path="prices" element={<PricesList />} />
      </Route>
    </Routes>
  );
}


// import { Routes, Route, Navigate } from "react-router-dom";
// import Layout from "./components/Layout.jsx";

// import Dashboard from "./pages/Dashboard.jsx";
// import OffersList from "./pages/offers/OffersList.jsx";
// import OfferForm from "./pages/offers/OfferForm.jsx";
// import ProductionsList from "./pages/productions/ProductionsList.jsx";
// import ProductionForm from "./pages/productions/ProductionForm.jsx";
// import OrdersList from "./pages/orders/OrdersList.jsx";
// import OrderForm from "./pages/orders/OrderForm.jsx";
// import Simulate from "./pages/market/Simulate.jsx";
// import PricesList from "./pages/prices/PricesList.jsx";

// export default function App() {
//   return (
//     <Routes>
//       <Route path="/" element={<Layout />}>
//         <Route index element={<Dashboard />} />

//         <Route path="offers" element={<OffersList />} />
//         <Route path="offers/new" element={<OfferForm />} />
//         <Route path="offers/:id/edit" element={<OfferForm />} />

//         <Route path="productions" element={<ProductionsList />} />
//         <Route path="productions/new" element={<ProductionForm />} />
//         <Route path="productions/:id/edit" element={<ProductionForm />} />

//         <Route path="orders" element={<OrdersList />} />
//         <Route path="orders/new" element={<OrderForm />} />

//         <Route path="market/simulate" element={<Simulate />} />
//         <Route path="prices" element={<PricesList />} />
//       </Route>

//       <Route path="*" element={<Navigate to="/" replace />} />
//     </Routes>
//   );
// }
