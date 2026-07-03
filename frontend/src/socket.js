import { io } from 'socket.io-client';

const URL = import.meta.env.VITE_API_URL || 'https://codebattlefinal.onrender.com';

const socket = io(URL, {
  autoConnect: true,
  reconnection: true,
});

export default socket;
