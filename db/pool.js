const { Pool } = require("pg");

module.exports = new Pool({
    host: 'localhost',
    user: 'postgres',
    password: '005522',
    database: 'members_only',
    port: 5432
})

// module.exports = new Pool({
//     connectionString: process.env.DATABASE_URL,
// })