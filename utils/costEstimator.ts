import { ProjectConfig, Database, ProjectFeatures } from '../types';

export interface CostEstimate {
    estimatedHostingCost: number; // monthly
    estimatedDevHoursSaved: number;
}

export const calculateCostSavings = (stack: string, database: Database, features: ProjectFeatures): CostEstimate => {
    let hosting = 300; // base ₹300

    if (database === Database.Postgres || database === Database.MySQL) hosting += 100;
    if (database === Database.Redis) hosting += 150;
    if (database === Database.Mongo) hosting += 120;

    let featureCount = 0;
    if (features.auth) featureCount++;
    if (features.payments) featureCount++;
    if (features.search) featureCount++;
    if (features.admin) featureCount++;
    if (features.notifications) featureCount++;
    if (features.analytics) featureCount++;

    hosting += (featureCount * 50);

    const hoursSaved = 40 + (featureCount * 8);

    return {
        estimatedHostingCost: hosting,
        estimatedDevHoursSaved: hoursSaved
    };
};
