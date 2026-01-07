import React, { useState, useEffect } from 'react';
import { addressService } from '../services/api';
import AddressForm from './AddressForm';
import EmptyState from './EmptyState';

function AddressList({ customerId, customerName }) {
  const [addresses, setAddresses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingAddress, setEditingAddress] = useState(null);

  useEffect(() => {
    loadAddresses();
  }, [customerId]);

  const loadAddresses = async () => {
    try {
      setLoading(true);
      const data = await addressService.getByCustomer(customerId);
      setAddresses(data);
    } catch (err) {
      console.error('Error loading addresses:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id, e) => {
    e.stopPropagation();
    if (window.confirm('¿Eliminar esta dirección?')) {
      try {
        await addressService.delete(id);
        loadAddresses();
      } catch (err) {
        alert('Error al eliminar dirección');
      }
    }
  };

  const handleFormSuccess = () => {
    setShowForm(false);
    setEditingAddress(null);
    loadAddresses();
  };

  const handleEdit = (address, e) => {
    e.stopPropagation();
    setEditingAddress(address);
    setShowForm(true);
  };

  const handleNew = () => {
    setEditingAddress(null);
    setShowForm(true);
  };

  if (loading) {
    return (
      <div className="text-center py-3">
        <div className="spinner-border spinner-border-sm"></div>
      </div>
    );
  }

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h6 style={{ margin: 0, color: '#2c3e50' }}>Direcciones</h6>
        <button className="btn-primary" style={{ padding: '6px 16px', fontSize: '0.9rem' }} onClick={handleNew}>
          + Agregar
        </button>
      </div>

      {addresses.length === 0 ? (
        <EmptyState message="No hay direcciones registradas..." />
      ) : (
        <table className="simple-table" style={{ fontSize: '0.85rem' }}>
          <thead>
            <tr>
              <th>Etiqueta</th>
              <th>Dirección</th>
              <th>Ciudad</th>
              <th>Principal</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {addresses.map(addr => (
              <tr key={addr.id}>
                <td>
                  {addr.label ? (
                    <span className="badge-primary-address">{addr.label}</span>
                  ) : (
                    <span style={{ color: '#95a5a6' }}>-</span>
                  )}
                </td>
                <td>
                  <strong style={{ color: '#2c3e50', fontSize: '0.9rem' }}>{addr.street}</strong>
                  {addr.sector && (
                    <>
                      <br />
                      <small style={{ color: '#95a5a6' }}>Sector: {addr.sector}</small>
                    </>
                  )}
                  {addr.reference && (
                    <>
                      <br />
                      <small style={{ color: '#5b5fc7' }}>Ref: {addr.reference}</small>
                    </>
                  )}
                </td>
                <td>
                  {addr.city}
                  {addr.province && (
                    <>
                      <br />
                      <small style={{ color: '#95a5a6' }}>{addr.province}</small>
                    </>
                  )}
                </td>
                <td>
                  {addr.isPrimary ? (
                    <span className="badge-primary-address">Principal</span>
                  ) : (
                    <span style={{ color: '#95a5a6' }}>-</span>
                  )}
                </td>
                <td>
                  <button
                    className="icon-button"
                    onClick={(e) => handleEdit(addr, e)}
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"/>
                    </svg>
                  </button>
                  <button
                    className="icon-button danger"
                    onClick={(e) => handleDelete(addr.id, e)}
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"/>
                    </svg>
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      <AddressForm
        customerId={customerId}
        address={editingAddress}
        onSuccess={handleFormSuccess}
        onCancel={() => {
          setShowForm(false);
          setEditingAddress(null);
        }}
        show={showForm}
      />
    </div>
  );
}

export default AddressList;
