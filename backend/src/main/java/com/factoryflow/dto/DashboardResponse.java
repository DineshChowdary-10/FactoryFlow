package com.factoryflow.dto;

public class DashboardResponse {

    private long totalProjects;
    private long activeProjects;
    private long completedProjects;
    private long atRiskProjects;
    private double productionEfficiency;
    private double qualityPerformance;
    private double onTimeDelivery;
    private long unreadNotifications;

    public DashboardResponse(long totalProjects, long activeProjects, long completedProjects,
                             long atRiskProjects, double productionEfficiency,
                             double qualityPerformance, double onTimeDelivery,
                             long unreadNotifications) {
        this.totalProjects = totalProjects;
        this.activeProjects = activeProjects;
        this.completedProjects = completedProjects;
        this.atRiskProjects = atRiskProjects;
        this.productionEfficiency = productionEfficiency;
        this.qualityPerformance = qualityPerformance;
        this.onTimeDelivery = onTimeDelivery;
        this.unreadNotifications = unreadNotifications;
    }

    public long getTotalProjects() {
        return totalProjects;
    }

    public long getActiveProjects() {
        return activeProjects;
    }

    public long getCompletedProjects() {
        return completedProjects;
    }

    public long getAtRiskProjects() {
        return atRiskProjects;
    }

    public double getProductionEfficiency() {
        return productionEfficiency;
    }

    public double getQualityPerformance() {
        return qualityPerformance;
    }

    public double getOnTimeDelivery() {
        return onTimeDelivery;
    }

    public long getUnreadNotifications() {
        return unreadNotifications;
    }
}
