import mysql from "mysql2/promise";

export async function getDb() {
  return await mysql.createConnection({
    host: "nozomi.proxy.rlwy.net",
    user: "root",
    password: "xkxuORKaTDYyjJETTtAByoEtAFtRrdJr",
    database: "railway",
    port: 50521,
  });
}


