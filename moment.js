import moment from 'moment';

// Get current date & time
const now = moment();

// Format examples
console.log("Default:", now.toString());
console.log("YYYY-MM-DD:", now.format("YYYY-MM-DD"));
console.log("DD/MM/YYYY:", now.format("DD/MM/YYYY"));
console.log("hh:mm A:", now.format("hh:mm A"));
console.log("MMMM Do YYYY, h:mm:ss a:", now.format("MMMM Do YYYY, h:mm:ss a"));
