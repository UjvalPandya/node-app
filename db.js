const mysql = require('mysql2/promise');

const pool = mysql.createPool({
    host: 'localhost',
    user: 'nodeuser',
    password: 'password',
    database: 'nodedb'
});

module.exports = pool;
