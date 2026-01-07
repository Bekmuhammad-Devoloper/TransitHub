import bcrypt from 'bcrypt';

class Bcrypt{
    constructor(salt) {
        this.salt=salt
    }
    async hash(password) {
        return await bcrypt.hash(password, this.salt);
    }
    async compare(password, hash) {
        return await bcrypt.compare(password, hash);
    }
}
const bcryptInstance = new Bcrypt(10);

export { bcryptInstance };