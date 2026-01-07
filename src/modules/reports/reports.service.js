import {CustomError} from '../../lib/customError.js';
import {reportsRepository} from './reports.repository.js';
import {ResData} from '../../lib/resData.js';

class ReportsService {
    #reportsRepository
    constructor(reportsRepository) {
        this.#reportsRepository = reportsRepository;
    }

    async daily() {
        const report = await this.#reportsRepository.daily();
        const response = new ResData(200, 'Daily report generated successfully', report);
        return response;
    }

    async weekly() {
        const report = await this.#reportsRepository.weekly();
        const response = new ResData(200, 'Weekly report generated successfully', report);
        return response;
    }

    async monthly() {
        const report = await this.#reportsRepository.monthly();
        const response = new ResData(200, 'Monthly report generated successfully', report);
        return response;
    }

    async yearly() {
        const report = await this.#reportsRepository.yearly();
        const response = new ResData(200, 'Yearly report generated successfully', report);
        return response;
    }

    async revenue() {
        const report = await this.#reportsRepository.revenue();
        const response = new ResData(200, 'Revenue report generated successfully', report);
        return response;
    }

    async expenses() {
        const report = await this.#reportsRepository.expenses();
        const response = new ResData(200, 'Expenses report generated successfully', report);
        return response;
    }

    async profit() {
        const report = await this.#reportsRepository.profit();
        const response = new ResData(200, 'Profit report generated successfully', report);
        return response;
    }

    async drivers() {
        const report = await this.#reportsRepository.drivers();
        const response = new ResData(200, 'Drivers report generated successfully', report);
        return response;
    }

    async vehicles() {
        const report = await this.#reportsRepository.vehicles();
        const response = new ResData(200, 'Vehicles report generated successfully', report);
        return response;
    }

    async clients() {
        const report = await this.#reportsRepository.clients();
        const response = new ResData(200, 'Clients report generated successfully', report);
        return response;
    }

    async exportReport(){
        const report = await this.#reportsRepository.exportReport();
        const response = new ResData(200, 'Exported report successfully', report);
        return response;
    }
}

const reportsService = new ReportsService(reportsRepository);

export {reportsService};