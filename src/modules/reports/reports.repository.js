import { BaseRepository } from "../../lib/sql_connection.js";

class ReportsRepository extends BaseRepository {
    constructor() {
        super();
    }

    async daily() {
        // Get today's orders
        const query = `
            SELECT 
                COUNT(*) as total_orders,
                COALESCE(SUM(price), 0) as total_revenue
            FROM orders 
            WHERE DATE(created_at) = CURRENT_DATE
        `;
        const row = await this.single(query);
        return {
            total_orders: parseInt(row?.total_orders || 0),
            total_revenue: parseFloat(row?.total_revenue || 0)
        };
    }

    async weekly() {
        // Get this week's orders
        const query = `
            SELECT 
                COUNT(*) as total_orders,
                COALESCE(SUM(price), 0) as total_revenue
            FROM orders 
            WHERE created_at >= CURRENT_DATE - INTERVAL '7 days'
        `;
        const row = await this.single(query);
        return {
            total_orders: parseInt(row?.total_orders || 0),
            total_revenue: parseFloat(row?.total_revenue || 0)
        };
    }

    async monthly() {
        // Get this month's orders
        const query = `
            SELECT 
                COUNT(*) as total_orders,
                COALESCE(SUM(price), 0) as total_revenue
            FROM orders 
            WHERE created_at >= CURRENT_DATE - INTERVAL '30 days'
        `;
        const row = await this.single(query);
        return {
            total_orders: parseInt(row?.total_orders || 0),
            total_revenue: parseFloat(row?.total_revenue || 0)
        };
    }

    async yearly() {
        // Get this year's orders
        const query = `
            SELECT 
                COUNT(*) as total_orders,
                COALESCE(SUM(price), 0) as total_revenue
            FROM orders 
            WHERE created_at >= CURRENT_DATE - INTERVAL '365 days'
        `;
        const row = await this.single(query);
        return {
            total_orders: parseInt(row?.total_orders || 0),
            total_revenue: parseFloat(row?.total_revenue || 0)
        };
    }

    async revenue() {
        const query = `SELECT COALESCE(SUM(amount), 0) as total_revenue FROM payments WHERE payment_status = 'completed'`;
        const row = await this.single(query);
        return { total_revenue: parseFloat(row?.total_revenue || 0) };
    }

    async expenses() {
        const query = `SELECT COALESCE(SUM(amount), 0) as total_expenses FROM expenses`;
        const row = await this.single(query);
        return { total_expenses: parseFloat(row?.total_expenses || 0) };
    }

    async profit() {
        const revenueQuery = `SELECT COALESCE(SUM(amount), 0) as total_revenue FROM payments WHERE payment_status = 'completed'`;
        const expensesQuery = `SELECT COALESCE(SUM(amount), 0) as total_expenses FROM expenses`;
        const revenue = await this.single(revenueQuery);
        const expenses = await this.single(expensesQuery);
        const totalRevenue = parseFloat(revenue?.total_revenue || 0);
        const totalExpenses = parseFloat(expenses?.total_expenses || 0);
        return { profit: totalRevenue - totalExpenses, total_revenue: totalRevenue, total_expenses: totalExpenses };
    }

    async drivers() {
        const query = `SELECT COUNT(*) as total_drivers FROM drivers`;
        const row = await this.single(query);
        return { total_drivers: parseInt(row?.total_drivers || 0) };
    }

    async vehicles() {
        const query = `SELECT COUNT(*) as total_vehicles FROM vehicles`;
        const row = await this.single(query);
        return { total_vehicles: parseInt(row?.total_vehicles || 0) };
    }

    async clients() {
        const query = `SELECT COUNT(*) as total_clients FROM clients`;
        const row = await this.single(query);
        return { total_clients: parseInt(row?.total_clients || 0) };
    }

    async exportReport() {
        // Export comprehensive report with all statistics
        const daily = await this.daily();
        const revenue = await this.revenue();
        const expenses = await this.expenses();
        const profit = await this.profit();
        const drivers = await this.drivers();
        const vehicles = await this.vehicles();
        const clients = await this.clients();
        
        return {
            daily_stats: daily,
            revenue_stats: revenue,
            expenses_stats: expenses,
            profit_stats: profit,
            drivers_count: drivers,
            vehicles_count: vehicles,
            clients_count: clients,
            generated_at: new Date()
        };
    }
}

const reportsRepository = new ReportsRepository();
export { reportsRepository };