import { config } from "../common/config/index.js";
import jwt from "jsonwebtoken";

class JWT {
    constructor(accSecret, refSecret, accTime, refTime) {
        this.accSecret = accSecret;
        this.refSecret = refSecret;
        this.accTime = accTime;
        this.refTime = refTime;
    }

    generateAccToken(data) {
        const pyload = {
            data,
            exp: Math.trunc(Date.now() / 1000) + this.accTime,
        };
        return jwt.sign(pyload, this.accSecret);
    }

    generateRefToken(data) {
        const pyload = {
            data,
            exp: Math.trunc(Date.now() / 1000) + this.refTime,
        };
        return jwt.sign(pyload, this.refSecret);
    }

    verifyAccToken(token) {
        const {data}=jwt.verify(token, this.accSecret);
        return data;
    }

    verifyRefToken(token) {
        const {data}=jwt.verify(token, this.refSecret);
        return data;
    }
}

const jwtInstance = new JWT(
    config.JWT_ACCESS_SECRET,
    config.JWT_REFRESH_SECRET,
    config.JWT_ACC_TIME,
    config.JWT_REF_TIME
);


export { jwtInstance };