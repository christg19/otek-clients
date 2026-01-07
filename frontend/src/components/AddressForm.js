import React, { useState, useEffect } from 'react';
import { addressService } from '../services/api';

function AddressForm({ customerId, address, onSuccess, onCancel, show }) {
  const [formData, setFormData] = useState({
    label: '',
    street: '',
    city: '',
    province: '',
    sector: '',
    postalCode: '',
    country: 'DO',
    reference: '',
    isPrimary: false,
    customerId: customerId
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [fieldErrors, setFieldErrors] = useState({});

  useEffect(() => {
    if (address) {
      setFormData({
        label: address.label || '',
        street: address.street || '',
        city: address.city || '',
        province: address.province || '',
        sector: address.sector || '',
        postalCode: address.postalCode || '',
        country: address.country || 'DO',
        reference: address.reference || '',
        isPrimary: address.isPrimary || false,
        customerId: customerId
      });
    } else {
      setFormData({
        label: '',
        street: '',
        city: '',
        province: '',
        sector: '',
        postalCode: '',
        country: 'DO',
        reference: '',
        isPrimary: false,
        customerId: customerId
      });
    }
    setError(null);
    setFieldErrors({});
  }, [address, customerId, show]);

  const handleChange = (e) => {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    const { name } = e.target;

    setFormData({
      ...formData,
      [name]: value
    });

    if (fieldErrors[name]) {
      setFieldErrors({ ...fieldErrors, [name]: null });
    }
  };

  const validateForm = () => {
    const errors = {};

    if (!formData.street.trim()) {
      errors.street = 'La calle es requerida';
    }

    if (!formData.city.trim()) {
      errors.city = 'La ciudad es requerida';
    }

    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setLoading(true);
    setError(null);

    try {
      if (address) {
        await addressService.update(address.id, formData);
      } else {
        await addressService.create(formData);
      }
      onSuccess();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (!show) return null;

  return (
    <div className="modal-overlay" onClick={onCancel}>
      <div
        className="modal-content"
        onClick={(e) => e.stopPropagation()}
        style={{ maxWidth: '700px' }}
      >
        <div className="modal-header">
          <h2 className="modal-title">
            {address ? 'Editar Dirección' : 'Nueva Dirección'}
          </h2>
          <button
            onClick={onCancel}
            style={{
              background: 'none',
              border: 'none',
              fontSize: '24px',
              cursor: 'pointer',
              color: '#7f8c8d'
            }}
          >
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="modal-body">
            {error && (
              <div style={{ padding: '12px', background: '#f8d7da', color: '#721c24', borderRadius: '6px', marginBottom: '16px' }}>
                {error}
              </div>
            )}

            <div className="form-group">
              <label className="form-label">Etiqueta</label>
              <input
                type="text"
                className="form-control"
                name="label"
                value={formData.label}
                onChange={handleChange}
                placeholder="Casa, Oficina, Entrega..."
              />
              <small style={{ color: '#7f8c8d', fontSize: '0.85rem' }}>
                Nombre para identificar fácilmente esta dirección
              </small>
            </div>

            <div className="form-group">
              <label className="form-label">Calle y Número *</label>
              <input
                type="text"
                className={`form-control ${fieldErrors.street ? 'is-invalid' : ''}`}
                name="street"
                value={formData.street}
                onChange={handleChange}
                placeholder="Ej: Calle Principal #123"
              />
              {fieldErrors.street && (
                <div className="invalid-feedback">{fieldErrors.street}</div>
              )}
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
              <div className="form-group">
                <label className="form-label">Ciudad *</label>
                <input
                  type="text"
                  className={`form-control ${fieldErrors.city ? 'is-invalid' : ''}`}
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  placeholder="Santo Domingo, Santiago..."
                />
                {fieldErrors.city && (
                  <div className="invalid-feedback">{fieldErrors.city}</div>
                )}
              </div>

              <div className="form-group">
                <label className="form-label">Provincia</label>
                <input
                  type="text"
                  className="form-control"
                  name="province"
                  value={formData.province}
                  onChange={handleChange}
                  placeholder="Distrito Nacional..."
                />
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
              <div className="form-group">
                <label className="form-label">Sector</label>
                <input
                  type="text"
                  className="form-control"
                  name="sector"
                  value={formData.sector}
                  onChange={handleChange}
                  placeholder="Los Jardines, Bella Vista..."
                />
              </div>

              <div className="form-group">
                <label className="form-label">Código Postal</label>
                <input
                  type="text"
                  className="form-control"
                  name="postalCode"
                  value={formData.postalCode}
                  onChange={handleChange}
                  placeholder="10101"
                />
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '16px' }}>
              <div className="form-group">
                <label className="form-label">País</label>
                <input
                  type="text"
                  className="form-control"
                  name="country"
                  value={formData.country}
                  onChange={handleChange}
                  maxLength="2"
                  placeholder="DO"
                />
                <small style={{ color: '#7f8c8d', fontSize: '0.85rem' }}>
                  Código ISO (2 letras)
                </small>
              </div>

              <div className="form-group">
                <label className="form-label">Referencia</label>
                <input
                  type="text"
                  className="form-control"
                  name="reference"
                  value={formData.reference}
                  onChange={handleChange}
                  placeholder="Frente al colmado Don Juan"
                />
                <small style={{ color: '#7f8c8d', fontSize: '0.85rem' }}>
                  Punto de referencia útil para entregas
                </small>
              </div>
            </div>

            <div className="form-group" style={{ marginBottom: 0 }}>
              <label style={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }}>
                <input
                  type="checkbox"
                  name="isPrimary"
                  checked={formData.isPrimary}
                  onChange={handleChange}
                  style={{ marginRight: '8px' }}
                />
                <span className="form-label" style={{ marginBottom: 0 }}>
                  Marcar como dirección principal
                </span>
              </label>
            </div>
          </div>

          <div className="modal-footer">
            <button
              type="button"
              className="btn-secondary"
              onClick={onCancel}
              disabled={loading}
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="btn-primary"
              disabled={loading}
            >
              {loading ? 'Guardando...' : 'Guardar Dirección'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddressForm;
