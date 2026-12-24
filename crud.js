// Q20. CRUD operations on the Account domain with Node.js and MySQL
const mysql = require("mysql2/promise");

async function createAccount(conn, holderName, balance, branch) {
    const [result] = await conn.execute(
        "insert into accounts (holderName, balance, branch) values (?, ?, ?)",
        [holderName, balance, branch]
    );
    console.log("Created account with id " + result.insertId);
    return result.insertId;
}

async function readAccounts(conn) {
    const [rows] = await conn.execute("select * from accounts");
    console.table(rows);
    return rows;
}

async function readAccount(conn, id) {
    const [rows] = await conn.execute("select * from accounts where id = ?", [id]);
    if (rows.length === 0) {
        console.log("No account found with id " + id);
    } else {
        console.table(rows);
    }
    return rows;
}

async function updateBalance(conn, id, balance) {
    const [result] = await conn.execute("update accounts set balance = ? where id = ?", [balance, id]);
    if (result.affectedRows === 0) {
        console.log("No account found with id " + id);
    } else {
        console.log("Updated the balance of account " + id);
    }
}

async function deleteAccount(conn, id) {
    const [result] = await conn.execute("delete from accounts where id = ?", [id]);
    if (result.affectedRows === 0) {
        console.log("No account found with id " + id);
    } else {
        console.log("Deleted account " + id);
    }
}

async function main() {
    let conn;
    try {
        conn = await mysql.createConnection({
            host: process.env.DB_HOST || "localhost",
            user: process.env.DB_USER || "root",
            password: process.env.DB_PASSWORD || "",
            database: "bank_db"
        });
        await conn.query("create table if not exists accounts (id int primary key auto_increment, holderName varchar(30) not null, balance decimal(12,2) not null, branch varchar(50))");
        console.log("Connected to MySQL (database bank_db)");

        console.log("\n--- CREATE ---");
        const id1 = await createAccount(conn, "Rahul Sharma", 25000, "Virar");
        const id2 = await createAccount(conn, "Priya Patil", 48000, "Mumbai");
        const id3 = await createAccount(conn, "Amit Verma", 15500, "Thane");

        console.log("\n--- READ (all) ---");
        await readAccounts(conn);

        console.log("\n--- READ (one) ---");
        await readAccount(conn, id1);

        console.log("\n--- UPDATE ---");
        await updateBalance(conn, id1, 30000);
        await readAccount(conn, id1);

        console.log("\n--- DELETE ---");
        await deleteAccount(conn, id3);
        await readAccounts(conn);
    } catch (error) {
        console.log("Error:", error.message);
    } finally {
        if (conn) {
            await conn.end();
        }
    }
}

main();
