import React, { useState } from 'react';
import './App.css';
import CustomerList from './components/CustomerList';
import CustomerForm from './components/CustomerForm';
import AddressList from './components/AddressList';

function App() {
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const [editingCustomer, setEditingCustomer] = useState(null);
  const [showCustomerForm, setShowCustomerForm] = useState(false);
  const [refresh, setRefresh] = useState(0);

  const handleCustomerSelect = (customer) => {
    setSelectedCustomer(customer);
  };

  const handleCustomerEdit = (customer) => {
    setEditingCustomer(customer);
    setShowCustomerForm(true);
  };

  const handleNewCustomer = () => {
    setEditingCustomer(null);
    setShowCustomerForm(true);
  };

  const handleCustomerFormSuccess = () => {
    setShowCustomerForm(false);
    setEditingCustomer(null);
    setRefresh(prev => prev + 1);
  };

  const handleCustomerFormCancel = () => {
    setShowCustomerForm(false);
    setEditingCustomer(null);
  };

  return (
    <div className="app-container">
      <h1 className="app-title">GESTIÓN DE CLIENTES</h1>

      <div style={{ display: 'flex', gap: '20px', alignItems: 'flex-start' }}>
        <div style={{ flex: selectedCustomer ? '1' : '1' }}>
          <CustomerList
            onSelect={handleCustomerSelect}
            onEdit={handleCustomerEdit}
            onNew={handleNewCustomer}
            refresh={refresh}
          />
        </div>

        {selectedCustomer && (
          <div style={{ flex: '1' }}>
            <div className="card-panel">
              <div className="panel-header">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <h5 style={{ margin: 0, color: '#2c3e50' }}>
                      {selectedCustomer.firstName} {selectedCustomer.lastName}
                    </h5>
                    <small style={{ color: '#7f8c8d' }}>
                      {selectedCustomer.email || 'Sin email'} • {selectedCustomer.phone || 'Sin teléfono'}
                    </small>
                  </div>
                  <button
                    className="btn-secondary"
                    style={{ padding: '6px 16px', fontSize: '0.9rem' }}
                    onClick={() => setSelectedCustomer(null)}
                  >
                    Cerrar
                  </button>
                </div>
              </div>
              <AddressList
                customerId={selectedCustomer.id}
                customerName={`${selectedCustomer.firstName} ${selectedCustomer.lastName}`}
              />
            </div>
          </div>
        )}
      </div>

      <CustomerForm
        customer={editingCustomer}
        onSuccess={handleCustomerFormSuccess}
        onCancel={handleCustomerFormCancel}
        show={showCustomerForm}
      />
    </div>
  );
}

export default App;
