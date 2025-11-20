import { useState } from "react";
import "./css/ChoosePaymentForm.css";

function ChoosePaymentForm({ onCancel, onCheckout , items }) {


    const total = items.reduce((sum, t) => sum + Number(t.price), 0);

      console.log({total})



  const [methods , setMethods] = useState({
    cash: "",
    credit: "",
    debit: ""
  });

  const handleSubmit = () => {
    const cash = Number(methods.cash) || 0;
    const credit = Number(methods.credit) || 0;
    const debit = Number(methods.debit) || 0;

    const sum = cash + credit + debit;

    if (sum !== total) {
      return alert(`Total must equal ${total}$`);
    }

    const finalCredit = credit * 1.02;
const finalDebit = debit * 1.02;


    onCheckout({ cash, finalCredit, finalDebit });

    setMethods({ cash: "", credit: "", debit: "" });
  };

  return (
    <div className="payment-cont">
      <div className="pay-form">
        <label className="options">
          <input
            type="number"
            placeholder="Cash"
            value={methods.cash}
            onChange={(e) => setMethods({ ...methods, cash: e.target.value })}
          />
        </label>

        <label className="options">
          <input
            type="number"
            placeholder="Credit"
            value={methods.credit}
            onChange={(e) => setMethods({ ...methods, credit: e.target.value })}
          />
        </label>

        <label className="options">
          <input
            type="number"
            placeholder="Debit"
            value={methods.debit}
            onChange={(e) => setMethods({ ...methods, debit: e.target.value })}
          />
        </label>

        <div className="red">Credit/Debit Adds a 2% processing fee</div>
      </div>

      <div className="buttons bt">
        <button onClick={onCancel}>Cancel</button>

        <button type="button" onClick={handleSubmit}>
          Checkout
        </button>
      </div>
    </div>
  );
}

export default ChoosePaymentForm;
