class ExpenseEntity {
    constructor(id, vehicle_id, route_id, expense_type, amount, expense_date, description, receipt_image, created_by) {
        this.id = id;
        this.vehicle_id = vehicle_id;
        this.route_id = route_id;
        this.expense_type = expense_type;
        this.amount = amount;
        this.expense_date = expense_date;
        this.description = description;
        this.receipt_image = receipt_image;
        this.created_by = created_by;
        this.created_at = new Date().toLocaleString('sv-SE');
        this.updated_at = new Date().toLocaleString('sv-SE');
    }
}

export { ExpenseEntity };