
import { useEffect, useState } from "react";
import suppliers from "../data/suppliers.json";
import bills from "../data/bills.json";
import "../components/PaymentModal.css"
export default function PaymentModal({setShowModel,payments,setPayments}) {

    const[selectSupplier,setSelectSupplier]=useState("")
    const[selectedBills, setSelectedBills]=useState([])
    const[paymentType,setPaymentType]=useState("Full");
    const[paymentAmount,setPaymentAmount]=useState("")
    const[error,setError]=useState("")
    const[amountError,setAmountError]=useState("")
    const [date, setDate] = useState(
  new Date().toISOString().split("T")[0]
);

const [reference, setReference] = useState(
  `PAY-${Date.now()}`
);

    const totalOutstanding = selectedBills.reduce(
  (sum, bill) => sum + bill.amount,
  0
);
useEffect(()=>{
    if(paymentType==="Full"){
        setPaymentAmount(totalOutstanding)
    }
},[totalOutstanding,paymentType])
const handleSave=()=>{
    setError("")
    if(selectSupplier===""){
        setError("Please select a supplier")
        return
    }
    if(selectedBills.length===0){
        setError("Please select atleast one bill")
        return
    }
    if(paymentAmount===""){
        setError("Please enter payment amount")
        return
    }
    const supplierName=suppliers.find((s)=>s.id===Number(selectSupplier)).name
    const paymentData={
        date,
        reference,
        supplier:supplierName,
        bills:selectedBills,
        amount:Number(paymentAmount),
        paymentType
    }
   setPayments((prev) => [...prev, paymentData]);

setSelectSupplier("");
setSelectedBills([]);
setPaymentAmount("");
setPaymentType("Full");
setError("");
setAmountError("")
setReference(`PAY-${Date.now()}`);

setShowModel(false);
}
  return (
    <div className="modal">

        <h2>Add Payment</h2>
        {error && (<p className="error">{error}</p>)}
        <div className="row">
  <div className="field">
    <label>Date</label>
    <input
      type="date"
      value={date}
      onChange={(e) => setDate(e.target.value)}
    />
  </div>

  <div className="field">
    <label>Reference</label>
    <input
      type="text"
      value={reference}
      readOnly
    />
  </div>
</div>
        <select value={selectSupplier} onChange={(e)=>{
            setSelectSupplier(e.target.value);
            setSelectedBills([])
            setPaymentAmount("")
            setError("")
        }}>
        <option value="">Select Supplier</option>
        {suppliers.map((supplier)=>(
            <option key={supplier.id} value={supplier.id}>{supplier.name}</option>
        ))}
        </select>
      <div className="bill-card">
          <h3>Bills({selectedBills.length}Selected)</h3>
        {
            bills.filter((bill)=>bill.supplierId===Number(selectSupplier))
            .map((bill)=>(
                <div key={bill.id} className="bill-item">
  <div>
    <input
      type="checkbox"
      checked={selectedBills.some((b) => b.id === bill.id)}
      onChange={(e) => {
        if (e.target.checked) {
          setSelectedBills([...selectedBills, bill]);
        } else {
          setSelectedBills(selectedBills.filter((b) => b.id !== bill.id));
        }
      }}
    />
    <strong style={{ marginLeft: "8px" }}>{bill.billNo}</strong>
  </div>

  <span>₹{bill.amount}</span>
</div>
            ))
        }
      </div>
        <h3 className="total">Total Outstanding: Rs.{totalOutstanding}</h3>
        <h3>Payment Type</h3>
        <div style={{margin:"15px 0"}}>
            <label>
            <input type='radio' value="Full" checked={paymentType==="Full"}
            onChange={()=>{
                setPaymentType("Full")
                setPaymentAmount(totalOutstanding);
                setError("")
            }}/>Full
        </label>
        <label style={{marginLeft:"20px"}}>
            <input type='radio' value="Partial" checked={paymentType==="Partial"}
            onChange={()=>{
                setPaymentType("Partial")
                setPaymentAmount("")
                setError("")
                setAmountError("")
            }}/>Partial
        </label>
        </div>
    <label>Payment Amount</label>
<br />
<input
  type="number"
  value={paymentAmount}
  readOnly={paymentType === "Full"}
  onChange={(e) => {
    if (paymentType === "Partial") {
      if (Number(e.target.value) <= totalOutstanding) {
        setPaymentAmount(e.target.value);
        setAmountError("");
      } else {
        setAmountError("Payment cannot exceed outstanding amount");
      }
    }
  }}
/>
{amountError && (
  <p style={{ color: "red", fontSize: "14px", marginTop: "5px" }}>
    {amountError}
  </p>
)}
<div className="actions">
  <button
    className="save-btn"
    onClick={handleSave}
    disabled={!selectSupplier || selectedBills.length === 0}
  >
    Save
  </button>

  <button
    className="close-btn"
    onClick={() => {
      setError("");
      setShowModel(false);
    }}
  >
    Close
  </button>
</div>
        
    </div>
  )
}
