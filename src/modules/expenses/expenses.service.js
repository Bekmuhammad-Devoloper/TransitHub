import {CustomError} from '../../lib/customError.js';
import { expensesRepository } from './expenses.repository.js';
import { ResData } from "../../lib/resData.js";
import { validator } from "../../lib/validator.js";
import { createExpenseDto } from "./dto/create-expenses.dto.js";
import { updateExpenseDto } from "./dto/update-expenses.dto.js";
import { ordersRepository } from "../orders/orders.repository.js";
import { vehiclesService } from '../vehicles/vehicles.service.js';

class ExpensesService{
    #expensesRepository
    #vehiclesService
    constructor(expensesRepository, vehiclesService) {
        this.#expensesRepository =expensesRepository;
        this.#vehiclesService = vehiclesService;
    }

    async create(dto) {
        const value = validator(createExpenseDto, dto);
        const vehicle = await this.#vehiclesService.getById(value.vehicle_id);
        if (!vehicle) {
            throw new CustomError(404, 'Vehicle not found');
        }
        const newExpense = await this.#expensesRepository.create(
            value.vehicle_id,
            value.route_id,
            value.expense_type,
            value.amount,
            value.expense_date,
            value.description,
            value.receipt_image,
            value.created_by
        );
        const response=new ResData(201,'Expense created successfully',newExpense);
        return response;
    }

    async getAll() {
        const expenses = await this.#expensesRepository.findAll();
        const response=new ResData(200,'Expenses retrieved successfully',expenses);
        return response;
    }

    async getById(id) {
        const expense = await this.#expensesRepository.findById(id);
        const response=new ResData(200,'Expense retrieved successfully',expense);
        return response;
    }

    async update(id, dto) {
        const value = validator(updateExpenseDto, dto);
        const vehicle = await this.#vehiclesService.getById(value.vehicle_id);
        if (value.vehicle_id && !vehicle) {
            throw new CustomError(404, 'Vehicle not found');
        }
        const updateData = {}
        if (value.vehicle_id) updateData.vehicle_id = value.vehicle_id;
        if (value.route_id) updateData.route_id = value.route_id;
        if (value.order_id) updateData.order_id = value.order_id;
        if (value.expense_type) updateData.expense_type = value.expense_type;
        if (value.amount) updateData.amount = value.amount;
        if (value.expense_date) updateData.expense_date = value.expense_date;
        if (value.description) updateData.description = value.description;
        if (value.receipt_image) updateData.receipt_image = value.receipt_image;
        const updatedExpense = await this.#expensesRepository.update(id, updateData);
        const response=new ResData(200,'Expense updated successfully',updatedExpense);
        return response;
    }

    async delete(id) {
        const expense = await this.#expensesRepository.findById(id);
        if (!expense) {
            throw new CustomError(404, 'Expense not found');
        }
        const deletedExpense = await this.#expensesRepository.delete(id);
        const response=new ResData(200,'Expense deleted successfully',deletedExpense);
        return response;
    }

    async getVehicleExpenses(vehicle_id) {
        const expenses = await this.#expensesRepository.getVehicleExpenses(vehicle_id);
        const response = new ResData(200, 'Vehicle expenses retrieved successfully', expenses);
        return response;
    }

    async getExpenseType(expense_type) {
        const expenses = await this.#expensesRepository.getExpenseType(expense_type);
        const response = new ResData(200, 'Expenses by type retrieved successfully', expenses);
        return response;
    }

    async getExpensesByDate(startDate, endDate) {
        const expenses = await this.#expensesRepository.getExpensesByDate(startDate, endDate);
        const response = new ResData(200, 'Expenses by date retrieved successfully', expenses);
        return response;
    }

    async getExpensesSummary() {
        const expenses = await this.#expensesRepository.getExpenseSummary();
        const response = new ResData(200, 'Expense summary retrieved successfully', expenses);
        return response;
    }
}

const expensesService = new ExpensesService(expensesRepository, vehiclesService);
export {expensesService};