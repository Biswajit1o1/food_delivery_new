import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:5001/api', //server port = 5001 NOT 5000
  headers: {
    'Content-Type': 'application/json',
  },
});

export default api;