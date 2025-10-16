import React, { useState, useEffect } from 'react';
import './App.css';
import ShopOwnerForm from './components/ShopOwnerForm';
import ShopOwnerList from './components/ShopOwnerList';

const App = () => {
  const [ShopOwners, setShopOwners] = useState([]);
  const [editingShopOwner, setEditingShopOwner] = useState(null);

  useEffect(() => {
    fetchShopOwners();
  }, []);

  const fetchShopOwners = async () => {
  try {
    const response = await fetch('http://localhost:8080/ShopOwnerService');
    const data = await response.json();

    // Filter out ShopOwners with id=0 or null name
    const validShopOwners = data.filter(ShopOwner => ShopOwner.id !== 0 && ShopOwner.name !== null);

    setShopOwners(validShopOwners);
    console.log(validShopOwners); // Debug
  } catch (error) {
    console.error('Error fetching ShopOwners:', error);
  }
};
}

export default App;
