const { Sequelize } = require("sequelize")

const postgres = new Sequelize("postgres", "postgres", "postgres", {
    dialect: "postgres", 
    port: 5499,
    host: "localhost",
    logging: false,
}); 

const connectDB = async () => {
    try {
        await postgres.authenticate();
        console.log("Database Connected Sucessfully")
        await postgres.sync(alter=true);
        console.log("Postgres Synced Sucessfully");
    } catch (error) {
        console.log(`Error Connecting to database ${error.message}`);
    }
}

module.exports = {postgres, connectDB};