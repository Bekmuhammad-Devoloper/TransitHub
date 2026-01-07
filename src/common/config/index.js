import dotenv from 'dotenv';
dotenv.config();

const config = {
    PORT: Number(process.env.PORT) || 7777,
    JWT_ACCESS_SECRET: process.env.JWT_ACCESS_SECRET,
    JWT_REFRESH_SECRET: process.env.JWT_REFRESH_SECRET,
    JWT_ACC_TIME: Number(process.env.JWT_ACC_TIME),
    JWT_REF_TIME: Number(process.env.JWT_REF_TIME)
};

export {config}