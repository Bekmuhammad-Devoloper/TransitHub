class ClientEntity {
    constructor(id, user_id, company_name, inn, address, balance, discount_percent, created_at, updated_at) {
        this.id = id;
        this.user_id = user_id;
        this.company_name = company_name;
        this.inn = inn;
        this.address = address;
        this.balance = balance;
        this.discount_percent = discount_percent;
        this.created_at = created_at;
        this.updated_at = updated_at;
    }
}

export { ClientEntity };