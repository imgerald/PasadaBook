// Model layer on the browser side: the only file that talks to the server.
const request = async (path, method = 'GET', body) => {
  let response;
  try {
    response = await fetch(`/api${path}`, {
      method,
      headers: body ? { 'Content-Type': 'application/json' } : {},
      body: body ? JSON.stringify(body) : undefined,
    });
  } catch {
    throw new Error('Cannot reach the server. Is it running?');
  }
  if (response.status === 204) return null;
  const data = await response.json();
  if (!response.ok) throw Object.assign(new Error(data.error), { status: response.status });
  return data;
};

const query = (range) => new URLSearchParams(range).toString();

export const api = {
  me: () => request('/me'),
  register: (data) => request('/register', 'POST', data),
  login: (data) => request('/login', 'POST', data),
  logout: () => request('/logout', 'POST'),
  saveSettings: (data) => request('/settings', 'PUT', data),
  dayByDate: (date) => request(`/days/date/${date}`),
  days: (range = {}) => request(`/days?${query(range)}`),
  createDay: (data) => request('/days', 'POST', data),
  updateDay: (id, data) => request(`/days/${id}`, 'PATCH', data),
  deleteDay: (id) => request(`/days/${id}`, 'DELETE'),
  addEntry: (dayId, data) => request(`/days/${dayId}/entries`, 'POST', data),
  deleteEntry: (dayId, entryId) => request(`/days/${dayId}/entries/${entryId}`, 'DELETE'),
  summary: (range) => request(`/summary?${query(range)}`),
};
