import { useState } from "react";
import "./css/AddTransactionForm.css"


function AddTransactionForm({onAdd , onCancel}){

    console.log("wl")

    const [form , setForm] = useState({name:"", price:"",fee:""})


    const handleSubmit = (i) => {
        i.preventDefault();

        if(!form.name || !form.price || !form.fee) return alert("missing fields ")
            onAdd(form);
        setForm({name:"", price:"",fee:""})
    }


    return (

    <form
      onSubmit={handleSubmit}
    >
      <input
        placeholder="Name"
        value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })}
      />
      <input
        placeholder="Price"
        type="number"
        value={form.price}
        onChange={(e) => setForm({ ...form, price: e.target.value })}
      />
      <input
        placeholder="Fee"
        type="number"
        value={form.fee}
        onChange={(e) => setForm({ ...form, fee: e.target.value })}
      />
      <div className="buttons">
      <button type="submit">Add</button>
      <button type="button" onClick={onCancel}>
        Cancel
      </button>
      </div>
    </form>
  );

}

export default AddTransactionForm;
