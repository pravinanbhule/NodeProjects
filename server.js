require("dotenv").config();
const app = require('./app');
const PORT = process.env.PORT || 5000;
const db = require('./models');
const start = async () => {
    try {
        await db.sequelize.authenticate();
        console.log("conencted to db");
        await db.sequelize.sync({ alter: true });
        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
        });
    } catch (error) {
        console.error("Error starting the server:", error);
    }
}

start();
