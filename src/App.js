// App.js (modified to use local mock data from Sprint1 - ShopOwner)
import React, { useState, useEffect } from 'react';
import './App.css';
import ShopOwnerForm from './components/ShopOwnerForm';
import ShopOwnerList from './components/ShopOwnerList';

const initialData = [
  {
    "id": 1,
    "name": "Rahul Sharma",
    "email": "rahul.sharma@example.com",
    "phone": "9876543210",
    "shopName": "Rahul's Electronics"
  },
  {
    "id": 2,
    "name": "Anita Verma",
    "email": "anita.verma@example.com",
    "phone": "9123456780",
    "shopName": "Anita Fashion"
  },
  {
    "id": 3,
    "name": "Suresh Kumar",
    "email": "suresh.kumar@example.com",
    "phone": "9988776655",
    "shopName": "Suresh Groceries"
  }
];

const App = () => {
  const [ShopOwners, setShopOwners] = useState([]); // keeping name 'ShopOwners' to match Sprint2 structure
  const [editingShopOwner, setEditingShopOwner] = useState(null);

  useEffect(() => {
    fetchShopOwners();
  }, []);

  const fetchShopOwners = () => {
    // load mock data (was Sprint1 ShopOwner data)
    setShopOwners(initialData);
  };

  const addShopOwner = (ShopOwner) => {
    // simple id assignment
    const newId = ShopOwners.length ? Math.max(...ShopOwners.map(s => s.id)) + 1 : 1;
    const newShopOwner = { ...ShopOwner, id: newId };
    setShopOwners(prev => [...prev, newShopOwner]);
  };

  const updateShopOwner = (id, updated) => {
    setShopOwners(prev => prev.map(s => s.id === id ? { ...s, ...updated } : s));
    setEditingShopOwner(null);
  };

  const deleteShopOwner = (id) => {
    if (!window.confirm('Are you sure you want to delete this entry?')) return;
    setShopOwners(prev => prev.filter(s => s.id !== id));
  };

  return (
    <div className="App">
      <h1>Shop Owners (Sprint1 data displayed in Sprint2 UI)</h1>
      <ShopOwnerForm
        editingShopOwner={editingShopOwner}
        setEditingShopOwner={setEditingShopOwner}
        addShopOwner={addShopOwner}
        updateShopOwner={updateShopOwner}
      />
      <ShopOwnerList
        ShopOwners={ShopOwners}
        setEditingShopOwner={setEditingShopOwner}
        deleteShopOwner={deleteShopOwner}
      />
    </div>
  );
};

export default App;
