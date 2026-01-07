import React, { useState, useEffect } from 'react';
import { customerService } from '../services/api';
import EmptyState from './EmptyState';

function CustomerList({ onSelect, onEdit, onNew, refresh }) {
  const [customers, setCustomers] = useState([]);
  const [filteredCustomers, setFilteredCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  useEffect(() => {
    loadCustomers();
  }, [refresh]);

  useEffect(() => {
    filterCustomers();
  }, [customers, searchTerm]);

  const loadCustomers = async () => {
    try {
      setLoading(true);
      const data = await customerService.getAll();
      setCustomers(data);
      setError(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const filterCustomers = () => {
    if (!searchTerm.trim()) {
      setFilteredCustomers(customers);
      return;
    }

    const term = searchTerm.toLowerCase();
    const filtered = customers.filter(c =>
      `${c.firstName} ${c.lastName}`.toLowerCase().includes(term) ||
      c.email?.toLowerCase().includes(term) ||
      c.idNumber?.includes(term)
    );
    setFilteredCustomers(filtered);
    setCurrentPage(1);
  };

  const handleDelete = async (id, e) => {
    e.stopPropagation();
    if (window.confirm('¿Eliminar este cliente y todas sus direcciones?')) {
      try {
        await customerService.delete(id);
        loadCustomers();
      } catch (err) {
        alert('Error al eliminar: ' + err.message);
      }
    }
  };

  const getStatusBadge = (status) => {
    const statusMap = {
      ACTIVE: { class: 'badge-active', label: 'Activo' },
      INACTIVE: { class: 'badge-inactive', label: 'Inactivo' },
      SUSPENDED: { class: 'badge-suspended', label: 'Suspendido' },
      PENDING_APPROVAL: { class: 'badge-pending', label: 'Pendiente' }
    };
    const config = statusMap[status] || { class: 'badge-inactive', label: status };
    return <span className={`badge-status ${config.class}`}>{config.label}</span>;
  };

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredCustomers.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(filteredCustomers.length / itemsPerPage);

  if (loading) {
    return (
      <div className="text-center py-5">
        <div className="spinner-border text-primary"></div>
        <p className="mt-2">Cargando clientes...</p>
      </div>
    );
  }

  if (error) return <div className="alert alert-danger">{error}</div>;

  return (
    <div>
      <div className="search-bar">
        <div style={{ position: 'relative' }}>
          <input
            type="text"
            className="search-input"
            placeholder="Busca tu cliente..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <svg
            style={{
              position: 'absolute',
              right: '12px',
              top: '50%',
              transform: 'translateY(-50%)',
              width: '20px',
              height: '20px',
              fill: '#7f8c8d'
            }}
            viewBox="0 0 24 24"
          >
            <path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/>
          </svg>
        </div>
      </div>

      {filteredCustomers.length === 0 ? (
        <EmptyState
          message={searchTerm ? 'No se encontraron clientes' : 'No hay clientes registrados...'}
        />
      ) : (
        <>
          <table className="simple-table">
            <thead>
              <tr>
                <th>Nombre</th>
                <th>Email</th>
                <th>Teléfono</th>
                <th>Estado</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {currentItems.map(customer => (
                <tr
                  key={customer.id}
                  onClick={() => onSelect(customer)}
                >
                  <td>
                    <strong style={{ color: '#2c3e50' }}>
                      {customer.firstName} {customer.lastName}
                    </strong>
                    <br />
                    <small style={{ color: '#95a5a6' }}>ID: {customer.idNumber}</small>
                  </td>
                  <td>{customer.email || '-'}</td>
                  <td>{customer.phone || '-'}</td>
                  <td>{getStatusBadge(customer.status)}</td>
                  <td onClick={(e) => e.stopPropagation()}>
                    <button
                      className="icon-button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onEdit(customer);
                      }}
                      title="Editar"
                    >
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"/>
                      </svg>
                    </button>
                    <button
                      className="icon-button danger"
                      onClick={(e) => handleDelete(customer.id, e)}
                      title="Eliminar"
                    >
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"/>
                      </svg>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {totalPages > 1 && (
            <div className="pagination-controls">
              <div>
                Mostrando {indexOfFirstItem + 1} - {Math.min(indexOfLastItem, filteredCustomers.length)} de {filteredCustomers.length}
              </div>
              <div className="pagination-buttons">
                <button
                  className="pagination-button"
                  onClick={() => setCurrentPage(currentPage - 1)}
                  disabled={currentPage === 1}
                >
                  Anterior
                </button>
                <span style={{ padding: '6px 12px', color: '#7f8c8d' }}>
                  {currentPage} de {totalPages}
                </span>
                <button
                  className="pagination-button"
                  onClick={() => setCurrentPage(currentPage + 1)}
                  disabled={currentPage === totalPages}
                >
                  Siguiente
                </button>
              </div>
            </div>
          )}
        </>
      )}

      <button className="fab-button" onClick={onNew} title="Nuevo Cliente">
        +
      </button>
    </div>
  );
}

export default CustomerList;
