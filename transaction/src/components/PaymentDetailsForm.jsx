import React, { forwardRef } from "react";
import "./css/PaymentDetailsForm.css";

const PaymentDetailsForm = forwardRef(({ title, items, methods }, ref) => {
  const total = items.reduce((sum, t) => sum + Number(t.price), 0);
  const amount = items.length;

  return (
    <div className="container ct" ref={ref}>
      <div className="title">
        <h3>{title}</h3>
      </div>

      {items.map((t) => (
        <div className="transaction tran" key={t.id}>
          <div className="name">{t.name}</div>
          <div className="price">${t.price}</div>
        </div>
      ))}

      <div className="total">
        <div className="t">Payment Methods :</div>
        <div className="t-price">
          {methods.cash}$ cash ,
          {methods.finalCredit}$ credit ,
          {methods.finalDebit}$ debit
        </div>
      </div>

      <div className="total">
        <div className="t">Amount :</div>
        <div className="t-price">{amount}</div>
      </div>

      <div className="total">
        <div className="t">Total :</div>
        <div className="t-price">{total}$</div>
      </div>

      <div className="subtotal">
        <div className="s">SubTotal :</div>
        <div className="s-price">{total}$</div>
      </div>
    </div>
  );
});

export default PaymentDetailsForm;
