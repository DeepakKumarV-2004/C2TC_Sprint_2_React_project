
import React, { useState, useEffect } from 'react';
import './ShopOwnerForm.css';

const ShopOwnerForm = ({ editingShopOwner, setEditingShopOwner, addShopOwner, updateShopOwner }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [shopName, setShopName] = useState('');

  useEffect(() => {
    if (editingShopOwner) {
      setName(editingShopOwner.name || '');
      setEmail(editingShopOwner.email || '');
      setPhone(editingShopOwner.phone || '');
      setShopName(editingShopOwner.shopName || '');
    } else {
      setName('');
      setEmail('');
      setPhone('');
      setShopName('');
    }
  }, [editingShopOwner]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const ShopOwner = { name, email, phone, shopName };
    if (editingShopOwner) {
      updateShopOwner(editingShopOwner.id, ShopOwner);
    } else {
      addShopOwner(ShopOwner);
    }
    // reset form
    setName(''); setEmail(''); setPhone(''); setShopName('');
  };

  const handleCancel = () => {
    setEditingShopOwner(null);
  };

  return (
    <form className="ShopOwner-form" onSubmit={handleSubmit}>
      <h2>{editingShopOwner ? 'Edit Shop Owner' : 'Add Shop Owner'}</h2>

      <label>Name</label>
      <input value={name} onChange={e => setName(e.target.value)} required />

      <label>Email</label>
      <input value={email} onChange={e => setEmail(e.target.value)} type="email" required />

      <label>Phone</label>
      <input value={phone} onChange={e => setPhone(e.target.value)} required />

      <label>Shop Name</label>
      <input value={shopName} onChange={e => setShopName(e.target.value)} required />

      <div className="buttons">
        <button type="submit">{editingShopOwner ? 'Update' : 'Add'}</button>
        {editingShopOwner && <button type="button" onClick={handleCancel}>Cancel</button>}
      </div>
    </form>
  );
};

export default ShopOwnerForm;
