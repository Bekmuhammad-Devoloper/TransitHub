class PaymentEntity {
    constructor(id, order_id, client_id, amount, payment_type, payment_status, payment_date, invoice_number, notes) {
        this.id = id;
        this.order_id = order_id;
        this.client_id = client_id;
        this.amount = amount;
        this.payment_type = payment_type;
        this.payment_status = payment_status;
        this.payment_date = payment_date;
        this.invoice_number = invoice_number;
        this.notes = notes;
    }
}

export { PaymentEntity };