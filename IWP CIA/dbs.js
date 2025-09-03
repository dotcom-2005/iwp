const db = require('./db.js');

const query = 'SELECT * FROM table1';

db.query(query, (error, results, fields) => {
    if (error) {
        console.error('Error executing query:', error);
        return;
    }
    console.log('Query results:', results);
});
