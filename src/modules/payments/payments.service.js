import {CustomError} from '../../lib/customError.js';
import {paymentsRepository} from './payments.repository.js';
import {ResData} from '../../lib/resData.js';
import {validator} from '../../lib/validator.js';
import {createPaymentDto} from './dto/create-payments.dto.js';
import { updatePaymentDto } from './dto/update-payments.dto.js';

class PaymentsService {
    #paymentsRepository
    constructor(paymentsRepository) {
        this.#paymentsRepository = paymentsRepository;
    }

    async create(dto) {
        const value = validator(createPaymentDto, dto);
        const newPayment = await this.#paymentsRepository.create(
            value.order_id,
            value.client_id,
            value.amount,
            value.payment_type,
            value.payment_date,
            value.payment_status,
            value.invoice_number,
            value.notes
        );
        const response = new ResData(201, 'Payment created successfully', newPayment);
        return response;
    }

    async getAll() {
        const payments = await this.#paymentsRepository.findAll();
        const response = new ResData(200, 'Payments retrieved successfully', payments);
        return response;
    }

    async getById(id) {
        const payment = await this.#paymentsRepository.findById(id);
        const response = new ResData(200, 'Payment retrieved successfully', payment);
        return response;
    }

    async update(id, dto) {
        const value = validator(updatePaymentDto, dto);
        const updateData = {}
        if (value.order_id) updateData.order_id = value.order_id;
        if (value.client_id) updateData.client_id = value.client_id;
        if (value.amount) updateData.amount = value.amount;
        if (value.payment_type) updateData.payment_type = value.payment_type;
        if (value.payment_date) updateData.payment_date = value.payment_date;
        if (value.payment_status) updateData.payment_status = value.payment_status;
        if (value.invoice_number) updateData.invoice_number = value.invoice_number;
        if (value.notes) updateData.notes = value.notes;
        const updatedPayment = await this.#paymentsRepository.update(id, updateData);
        const response = new ResData(200, 'Payment updated successfully', updatedPayment);
        return response;
    }

    async delete(id) {
        const payment = await this.#paymentsRepository.findById(id);
        const deletedPayment = await this.#paymentsRepository.delete(id);
        const response = new ResData(200, 'Payment deleted successfully', deletedPayment);
        return response;
    }

    async getPaymentsPending() {
        const payments = await this.#paymentsRepository.findByStatus('pending');
        const response = new ResData(200, 'Pending payments retrieved successfully', payments);
        return response;
    }

    async getPaymentsOverdue() {
        const payments = await this.#paymentsRepository.findByStatus('overdue');
        const response = new ResData(200, 'Overdue payments retrieved successfully', payments);
        return response;
    }

    async getPaymentsByClientId(clientId) {
        const payments = await this.#paymentsRepository.findByClientId(clientId);
        const response = new ResData(200, 'Payments for client retrieved successfully', payments);
        return response;
    }

    async getPaymentsByOrderId(orderId) {
        const payments = await this.#paymentsRepository.findByOrderId(orderId);
        const response = new ResData(200, 'Payments for order retrieved successfully', payments);
        return response;
    }

    async getPaymentsConfirm() {
        const payments = await this.#paymentsRepository.findByStatus('confirm');
        const response = new ResData(200, 'Payments to confirm retrieved successfully', payments);
        return response;
    }
}

const paymentsService = new PaymentsService(paymentsRepository);
export { paymentsService };
