// Backend URL - hardcoded to deployed URL for production
const API_URL = 'https://nutrieatcoach-backend-deployment-latest.onrender.com';

// Helper kept for compatibility: returns configured API URL.
async function getAvailableAPI() {
  return API_URL;
}

export const registerUser = async (userData) => {
  const api = await getAvailableAPI();
  const response = await fetch(`${api}/api/auth/register`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(userData),
  });

  const contentType = response.headers.get('content-type') || '';
  let body = null;
  try {
    if (contentType.includes('application/json')) body = await response.json();
    else body = await response.text();
  } catch (e) {
    body = null;
  }

  if (!response.ok) {
    // Derive a useful error message from the backend response when possible
    let msg = 'Registration failed';
    if (body) {
      if (typeof body === 'object') {
        if (body.message) msg = body.message;
        else if (body.error) msg = body.error;
        else if (body.errors) {
          if (Array.isArray(body.errors)) msg = body.errors.map(e => e.msg || e.message || e).join(', ');
          else if (body.errors.username) msg = body.errors.username;
          else if (body.errors.email) msg = body.errors.email;
        }
      } else if (typeof body === 'string') {
        msg = body;
      }
    }
    throw new Error(msg);
  }

  return body;
};

export const loginUser = async (credentials) => {
  const api = await getAvailableAPI();
  const response = await fetch(`${api}/api/auth/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(credentials),
  });
  if(!response.ok) {
    throw new Error("Invalid login credentials");
  }
  return response.json();
};

export const getWithAuth = async (endpoint) => {
    const api = await getAvailableAPI();
    const token = localStorage.getItem("token");
    const response = await fetch(`${api}/api${endpoint}`, {
      headers: {
        "Authorization": `Bearer ${token}`
      },
    });
    return response.json();
};