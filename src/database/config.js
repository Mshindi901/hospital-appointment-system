import { Sequelize } from "sequelize";
import dotenv from 'dotenv';
dotenv.config();

const sequelize = new Sequelize({
    dialect: 'sqlite',
    storage: './DB/storage',
    logging: false
});

export default sequelize;