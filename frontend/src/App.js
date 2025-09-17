import React, { useState } from "react";
import InventoryForm from "./components/InventoryForm";
import InventoryList from "./components/InventoryList";

function App() {
  const [refresh, setRefresh] = useState(false);

  return (
    <div className="app-container">
      <h1>Inventory Management</h1>
      <InventoryForm onSuccess={() => setRefresh(!refresh)} />
      <InventoryList refresh={refresh} />
    </div>
  );
}

export default App;
