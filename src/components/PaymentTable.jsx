import React from 'react'
import "../App.css"
export default function PaymentTable({payments,setSelectedPayment,setShowViewModal,setShowModel}) {
  return (
    <div>
        
       {
        payments.length===0?(
            <p>No Payments Available</p>
        ):(
            <div className='table-container'>
                <table border="1" cellPadding={10}>
                <thead>
                    <tr>
                        <th>Date</th>
                        <th>Reference</th>
                        <th>Supplier</th>
                        <th>No of Bills</th>
                        <th>Amount</th>
                        <th>Payment Type</th>
                    </tr>
                </thead>
                <tbody>
                    {payments.map((payment,index)=>(
                        <tr key={index} onClick={() => {
  setShowModel(false);
  setSelectedPayment(payment);
  setShowViewModal(true);
}} style={{ cursor: "pointer" }}>
                            <td>{payment.date}</td>
                            <td>{payment.reference}</td>
                            <td>{payment.supplier}</td>
                            <td>{payment.bills.length}</td>
                            <td>{payment.amount}</td>
                            <td>{payment.paymentType}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
                </div>
        )
       }
    </div>
  )
}
