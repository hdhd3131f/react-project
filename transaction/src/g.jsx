//   const [transactions, setTransactions] = useState([]);

//   const [selected, setSelected] = useState([]);

//   const [showForm, setShowForm] = useState(false);

//   const [form, setForm] = useState({ name: "", price: "", fee: "" });

//   // Add transaction
//   const handleAdd = () => {
//     if (!form.name || !form.price || !form.fee) {
//       alert("Please fill all fields!");
//       return;
//     }
//     const newTransaction = { ...form, id: Date.now() };
//     setTransactions([...transactions, newTransaction]);
//     setForm({ name: "", price: "", fee: "" });
//     setShowForm(false);
//   };

//   // Select transaction to move to the second container
//   const handleSelect = (t) => {
//     if (!selected.find((x) => x.id === t.id)) {
//       setSelected([...selected, t]);
//     }
//   };

//   return (
//     <div
//       style={{
//         display: "flex",
//         flexDirection: "column",
//         alignItems: "center",
//         gap: "20px",
//         padding: "20px",
//       }}
//     >
//       {/* Add Transaction Button */}
//       <button onClick={() => setShowForm(true)}>Add Transaction</button>

//       {/* Popup Form */}
//       {showForm && (
//         <div
//           style={{
//             border: "1px solid lightgray",
//             padding: "15px",
//             background: "#f7f7f7",
//             borderRadius: "8px",
//             display: "flex",
//             flexDirection: "column",
//             gap: "10px",
//           }}
//         >
//           <input
//             placeholder="Name"
//             value={form.name}
//             onChange={(e) => setForm({ ...form, name: e.target.value })}
//           />
//           <input
//             placeholder="Price"
//             type="number"
//             value={form.price}
//             onChange={(e) => setForm({ ...form, price: e.target.value })}
//           />
//           <input
//             placeholder="Fee"
//             type="number"
//             value={form.fee}
//             onChange={(e) => setForm({ ...form, fee: e.target.value })}
//           />
//           <div style={{ display: "flex", gap: "10px" }}>
//             <button onClick={handleAdd}>Add</button>
//             <button onClick={() => setShowForm(false)}>Cancel</button>
//           </div>
//         </div>
//       )}

//       {/* Containers */}
//       <div style={{ display: "flex", gap: "30px", marginTop: "20px" }}>
//         {/* Container 1 - All Transactions */}
//         <div
//           style={{
//             border: "2px solid gray",
//             width: "200px",
//             minHeight: "200px",
//             padding: "10px",
//           }}
//         >
//           <h3>All Transactions</h3>
//           {transactions.length === 0 && <p style={{ color: "gray" }}>No transactions</p>}
//           {transactions.map((t) => (
//             <div
//               key={t.id}
//               onClick={() => handleSelect(t)}
//               style={{ cursor: "pointer", marginBottom: "8px" }}
//             >
//               {t.name} (${t.price})
//             </div>
//           ))}
//         </div>

//         {/* Container 2 - Selected Transactions */}
//         <div
//           style={{
//             border: "2px solid gray",
//             width: "200px",
//             minHeight: "200px",
//             padding: "10px",
//           }}
//         >
//           <h3>Selected</h3>
//           {selected.length === 0 && <p style={{ color: "gray" }}>No selected items</p>}
//           {selected.map((t) => (
//             <div key={t.id}>
//               {t.name} (${t.price})
//             </div>
//           ))}
//         </div>
//       </div>
//     </div>
//   );