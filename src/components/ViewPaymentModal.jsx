export default function ViewPaymentModal({
  payment,
  setShowViewModal,
}) { if(!payment)return null
  return (
    <div className="modal">

      <h2>Payment Details</h2>

      <p><strong>Date:</strong> {payment.date}</p>

      <p><strong>Reference:</strong> {payment.reference}</p>

      <p><strong>Supplier:</strong> {payment.supplier}</p>

      <p><strong>Payment Type:</strong> {payment.paymentType}</p>

      <p><strong>Amount:</strong> ₹{payment.amount}</p>

      <h3>Bills</h3>

      <ul>
        {payment.bills.map((bill) => (
          <li key={bill.id}>
            {bill.billNo} - ₹{bill.amount}
          </li>
        ))}
      </ul>

      <button
        onClick={() => setShowViewModal(false)}
      >
        Close
      </button>

    </div>
  );
}