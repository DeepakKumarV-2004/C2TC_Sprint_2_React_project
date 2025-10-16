
import React from 'react';
import './ShopOwnerList.css';

const ShopOwnerList = ({ ShopOwners, deleteShopOwner, setEditingShopOwner }) => {

  return (
    <div className="ShopOwner-list">
      <h2>Shop Owners</h2>
      {ShopOwners.length === 0 ? <p>No records found.</p> : (
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Shop Name</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {ShopOwners.map(s => (
              <tr key={s.id}>
                <td>{s.id}</td>
                <td>{s.name}</td>
                <td>{s.email}</td>
                <td>{s.phone}</td>
                <td>{s.shopName}</td>
                <td>
                  <button onClick={() => setEditingShopOwner(s)}>Edit</button>
                  <button onClick={() => deleteShopOwner(s.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default ShopOwnerList;
