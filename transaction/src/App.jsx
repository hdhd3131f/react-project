import { useRef ,useState } from "react";
import "./App.css";
import AddTransactionForm from "./components/AddTransactionForm";
import TransactionList from "./components/TransactionList";
import SelectedTransactions from "./components/SelectedTransactions";
import ChoosePaymentForm from "./components/ChoosePaymentForm";
import PaymentDetailsForm from "./components/PaymentDetailsForm";
("./components/PaymentDetailsForm");

function App() {
  const [transactions, setTransactions] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [selected, setSelected] = useState([]);
  const [showPaymentMethod, setShowPaymentMethod] = useState(false);
  const [showPaymentDetails, setShowPaymentDetails] = useState(false);
  const [paymentDetails, setPaymentDetails] = useState([]);


    const paymentRef = useRef();


  const handleAdd = (transaction) => {
    setTransactions([...transactions, { ...transaction, id: Date.now() }]);
    setShowForm(false);
  };

  const handleSelect = (t) => {
    if (!selected.find((x) => x.id === t.id)) {
      setSelected([...selected, t]);
    }
  };

  const handlePayment = (methods) => {
    if (!paymentDetails.includes(methods)) {
      setPaymentDetails([...paymentDetails, methods]);

      setTimeout(() => {
      window.print();
    }, 3000);   
  };
    
  };

  return (
    <main>
      <div className="nav-bar">
        <h1>Welcome</h1>
      </div>
      <section className="content">
        <div className="content-cont">
          <button onClick={() => setShowForm(true)}>Add Transaction</button>

          {showForm && (
            <AddTransactionForm
              onAdd={handleAdd}
              onCancel={() => setShowForm(false)}
            />
          )}

          <TransactionList
            title="Transactions Pos Menu"
            items={transactions}
            onSelect={handleSelect}
          />

          <SelectedTransactions
            onComplete={() => setShowPaymentMethod(true)}
            onClear={() => (setPaymentDetails([]), setSelected([]), setShowPaymentMethod(false) , setShowPaymentDetails(false))}
            title="Transactions List"
            items={selected}
          />

          {showPaymentMethod && (
            <ChoosePaymentForm
              items={selected}
              onCheckout={(methods) => {
                handlePayment(methods);
                setShowPaymentDetails(true);
                setShowPaymentMethod(false)
              }}
              onCancel={() => setShowPaymentMethod(false)}
            />
          )}

          {showPaymentDetails && (
            <PaymentDetailsForm
              ref={paymentRef}
              title="Payment Details"
              items={selected}
              methods={paymentDetails[0]}
            />
          )}
        </div>
      </section>
    </main>
  );
}

export default App;
