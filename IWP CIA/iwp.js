// Import EventEmitter
const EventEmitter = require('events');
const myEmitter = new EventEmitter();

// Define the event listener for "userLogged"
myEmitter.on('userLogged', (username) => {
  console.log(`User ${username} has logged in.`);
});

// Trigger (emit) the event
myEmitter.emit('userLogged', 'Cimil');
