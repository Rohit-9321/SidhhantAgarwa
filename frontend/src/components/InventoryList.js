import React, { useEffect, useState } from "react";
import axios from "axios";

function InventoryList({ refresh }) {
  const [items, setItems] = useState([]);
  const [filters, setFilters] = useState({ vendorName: "", date: "" });
  const [loading, setLoading] = useState(false);

  useEffect(() => { fetchItems(); }, [refresh]);

  const fetchItems = async () => {
    setLoading(true);
    try{
      const res = await axios.get("https://sidhhantagarwa-backend.onrender.com/api/inventory", { params: filters });
      setItems(res.data);
    }catch(err){
      console.error(err);
      alert("Failed to fetch items");
    }finally{ setLoading(false); }
  };

  const handleChange = (e) => setFilters({ ...filters, [e.target.name]: e.target.value });

  return (
    <div className="card">
      <h2>Inventory List</h2>
      <div className="filters">
        <input className="input" name="vendorName" placeholder="Filter by Vendor" onChange={handleChange} value={filters.vendorName} />
        <input className="input" name="date" type="date" onChange={handleChange} value={filters.date} />
        <button className="btn" onClick={fetchItems}>Apply Filters</button>
        <button className="btn secondary" onClick={() => { setFilters({ vendorName: "", date: "" }); setItems([]); fetchItems(); }}>Clear</button>
      </div>

      {loading ? <div className="small">Loading…</div> :
        items.length === 0 ? <div className="empty">No items found</div> :
        <table className="table">
          <thead>
            <tr>
              <th>Item Code</th><th>Name 1</th><th>Name 2</th><th>Price</th><th>Vendor</th><th>Date</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr key={item._id}>
                <td>{item.itemCode}</td>
                <td>{item.name1}</td>
                <td>{item.name2}</td>
                <td>{item.price}</td>
                <td>{item.vendorName}</td>
                <td>{new Date(item.date).toLocaleDateString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      }
    </div>
  );
}

export default InventoryList;
