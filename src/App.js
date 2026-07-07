import React, { useState ,useEffect} from 'react'
import PaymentTable from './components/PaymentTable'
import PaymentModal from './components/PaymentModal'
import "../src/App.css"
import ViewPaymentModal from "./components/ViewPaymentModal";
export default function App() {
  const [showModel,setShowModel]=useState(false)
  const [payments, setPayments] = useState(() => {
  const savedPayments = localStorage.getItem("payments");   
  return savedPayments ? JSON.parse(savedPayments) : [];
});
const [selectedPayment, setSelectedPayment] = useState(null);
  const [showViewModal, setShowViewModal] = useState(false);
useEffect(() => {
  localStorage.setItem("payments", JSON.stringify(payments));
}, [payments]);

  return (
    <div className='App'>
      <h1>💳 Payment Management</h1>

<div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
  <h2>Payments</h2>

  <button
  onClick={() => {
    setShowViewModal(false);
    setShowModel(true);
  }}
>
  + Add Payment
</button>
</div>

<PaymentTable payments={payments}
setSelectedPayment={setSelectedPayment}
  setShowViewModal={setShowViewModal}
  setShowModel={setShowModel}
 />
      

      

     {showModel ? (
  <PaymentModal
    setShowModel={setShowModel}
    payments={payments}
    setPayments={setPayments}
  />
) : showViewModal ? (
  <ViewPaymentModal
    payment={selectedPayment}
    setShowViewModal={setShowViewModal}
  />
) : null}
    </div>
  )
}
