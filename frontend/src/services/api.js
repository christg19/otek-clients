const API_URL = 'http://localhost:8080/api';

export const customerService = {
  getAll: async () => {
    const response = await fetch(`${API_URL}/customers`);
    if (!response.ok) throw new Error('Error fetching customers');
    return response.json();
  },

  getById: async (id) => {
    const response = await fetch(`${API_URL}/customers/${id}`);
    if (!response.ok) throw new Error('Error fetching customer');
    return response.json();
  },

  create: async (data) => {
    const response = await fetch(`${API_URL}/customers`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Error creating customer');
    }
    const result = await response.json();
    return result;
  },

  update: async (id, data) => {
    const response = await fetch(`${API_URL}/customers/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!response.ok) throw new Error('Error updating customer');
    return response.json();
  },

  delete: async (id) => {
    const response = await fetch(`${API_URL}/customers/${id}`, {
      method: 'DELETE',
    });
    if (!response.ok) throw new Error('Error deleting customer');
  },
};

export const addressService = {
  getByCustomer: async (customerId) => {
    const response = await fetch(`${API_URL}/addresses/customer/${customerId}`);
    if (!response.ok) throw new Error('Error fetching addresses');
    const data = await response.json();
    return data;
  },

  create: async (data) => {
    const response = await fetch(`${API_URL}/addresses`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!response.ok) throw new Error('Error creating address');
    return response.json();
  },

  update: async (id, data) => {
    const response = await fetch(`${API_URL}/addresses/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!response.ok) throw new Error('Error updating address');
    return response.json();
  },

  delete: async (id) => {
    const response = await fetch(`${API_URL}/addresses/${id}`, {
      method: 'DELETE',
    });
    if (!response.ok) throw new Error('Error deleting address');
  },
};
