import { Platform } from 'react-native';

// Android emulator uses 10.0.2.2 to reach host machine's localhost.
// For a physical device, replace this with your PC's local IP address (e.g. http://192.168.1.5:5000).
const HOST =
  Platform.OS === 'android'
    ? 'http://10.0.2.2:5000'
    : 'http://localhost:5000';

const ITEMS_URL = `${HOST}/api/items`;
const AUTH_URL = `${HOST}/api/auth`;

let authToken = null;

export const setAuthToken = (token) => {
  authToken = token;
};

export const getAuthToken = () => authToken;

const getHeaders = () => {
  const headers = { 'Content-Type': 'application/json' };
  if (authToken) {
    headers.Authorization = `Bearer ${authToken}`;
  }
  return headers;
};

// ---------------- AUTH APIs ----------------

export const signupUser = async ({ name, shopName, email, password }) => {
  const response = await fetch(`${AUTH_URL}/signup`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, shopName, email, password }),
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.message || 'Signup failed');
  }
  if (data.token) {
    setAuthToken(data.token);
  }
  return data;
};

export const loginUser = async ({ email, password }) => {
  const response = await fetch(`${AUTH_URL}/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.message || 'Login failed');
  }
  if (data.token) {
    setAuthToken(data.token);
  }
  return data;
};

export const logoutUser = () => {
  setAuthToken(null);
};

// ---------------- ITEMS APIs ----------------

export const fetchItems = async ({ search = '', category = 'All' } = {}) => {
  const params = [];
  if (search.trim()) {
    params.push(`search=${encodeURIComponent(search.trim())}`);
  }
  if (category && category !== 'All') {
    params.push(`category=${encodeURIComponent(category)}`);
  }
  const query = params.length > 0 ? `?${params.join('&')}` : '';

  const response = await fetch(`${ITEMS_URL}${query}`, {
    headers: getHeaders(),
  });
  if (!response.ok) {
    throw new Error('Failed to fetch items');
  }
  return response.json();
};

export const createItem = async (item) => {
  const response = await fetch(ITEMS_URL, {
    method: 'POST',
    headers: getHeaders(),
    body: JSON.stringify(item),
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.message || 'Failed to create item');
  }
  return data;
};

export const updateItem = async (id, item) => {
  const response = await fetch(`${ITEMS_URL}/${id}`, {
    method: 'PUT',
    headers: getHeaders(),
    body: JSON.stringify(item),
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.message || 'Failed to update item');
  }
  return data;
};

export const deleteItem = async (id) => {
  const response = await fetch(`${ITEMS_URL}/${id}`, {
    method: 'DELETE',
    headers: getHeaders(),
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.message || 'Failed to delete item');
  }
  return data;
};
