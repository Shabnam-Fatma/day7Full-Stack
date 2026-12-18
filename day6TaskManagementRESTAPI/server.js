import "dotenv/config";
import app from "./src/app.js";
import pool from "./src/config/database.js";

const PORT = process.env.PORT || 3000;


async function startServer() {
    try {
        const connection = await pool.getConnection();
        console.log("MySQL connected successfully!");
        connection.release();

        app.listen(PORT, () => {
            console.log(`Server is listening on ${PORT}`);
        });
    } catch (error) {
        console.error("Database connection failed:", error.message);
        process.exit(1);
    }
}
startServer();