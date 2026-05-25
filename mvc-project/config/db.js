import sql from "mssql/msnodesqlv8.js";

const config = {
  connectionString:
    "Driver={ODBC Driver 17 for SQL Server};" +
    "Server=laptop-469;" +
    "Database=Task_Mangement_System;" +
    "Trusted_Connection=Yes;" +
    "Encrypt=Yes;" +
    "TrustServerCertificate=Yes;",

  driver: "msnodesqlv8"
};

async function connectDB() {
    try {
        await sql.connect(config);
        console.log("MSSQL Connected");
    } catch (err) {
        console.log(err);
    }
}

export { sql, config,connectDB };