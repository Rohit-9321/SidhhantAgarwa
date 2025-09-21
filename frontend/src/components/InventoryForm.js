import React, { useState } from "react";
import axios from "axios";

function InventoryForm({ onSuccess }) {
  const [form, setForm] = useState({
    itemCode: "",
    name1: "",
    name2: "",
    price: "",
    vendorName: "",
    date: ""
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try{
      await axios.post("https://sidhhantagarwa-backend.onrender.com/api/inventory", form);
      setForm({ itemCode: "", name1: "", name2: "", price: "", vendorName: "", date: "" });
      onSuccess();
    }catch(err){
      console.error(err);
      alert("Failed to add item");
    }finally{ setLoading(false); }
  };

  return (
    <div className="card">
      <h2>Add Inventory</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-row">
          <input className="input" name="itemCode" placeholder="Item Code" value={form.itemCode} onChange={handleChange} required />
          <input className="input" name="name1" placeholder="Name 1" value={form.name1} onChange={handleChange} />
          <input className="input" name="name2" placeholder="Name 2" value={form.name2} onChange={handleChange} />
        </div>
        <div className="form-row">
          <input className="input" name="price" type="number" placeholder="Price" value={form.price} onChange={handleChange} />
          <input className="input" name="vendorName" placeholder="Vendor Name" value={form.vendorName} onChange={handleChange} />
          <input className="input" name="date" type="date" value={form.date} onChange={handleChange} required />
        </div>
        <div style={{display:"flex", gap:10}}>
          <button className="btn" type="submit" disabled={loading}>{loading ? "Saving..." : "Add Item"}</button>
          <button type="button" className="btn secondary" onClick={() => setForm({ itemCode: "", name1: "", name2: "", price: "", vendorName: "", date: "" })}>Reset</button>
        </div>
      </form>
    </div>
  );
}

export default InventoryForm;
