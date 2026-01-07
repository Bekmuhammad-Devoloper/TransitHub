import { v4 as uuidv4 } from 'uuid';

class UserEntity{
    constructor(id, full_name, email, phone, password, status, role, created_at, updated_at) {
        this.id = id || uuidv4() // Generate UUID if not provided
        this.full_name = full_name
        this.email = email
        this.phone = phone
        this.password = password
        this.status = status
        this.role = role
        this.created_at = created_at || new Date().toLocaleString('sv-SE')
        this.updated_at = updated_at || new Date().toLocaleString('sv-SE')
    }
}

export {UserEntity}