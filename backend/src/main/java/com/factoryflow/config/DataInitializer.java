package com.factoryflow.config;

import com.factoryflow.entity.Notification;
import com.factoryflow.entity.Project;
import com.factoryflow.repository.NotificationRepository;
import com.factoryflow.repository.ProjectRepository;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

@Component
public class DataInitializer implements CommandLineRunner {

    private final ProjectRepository projects;
    private final NotificationRepository notifications;

    public DataInitializer(ProjectRepository projects, NotificationRepository notifications) {
        this.projects = projects;
        this.notifications = notifications;
    }

    @Override
    public void run(String... args) {
        if (projects.count() == 0) {
            projects.saveAll(List.of(
                new Project("Rotary Pump Assembly Line", "Harbor Industrial", "K. Deshmukh", "On Track", 78,
                        LocalDate.of(2026, 10, 12), LocalDate.of(2027, 1, 20)),
                new Project("Solar Bracket Stamping Run", "SunCrest Power", "M. Rao", "In Progress", 54,
                        LocalDate.of(2026, 11, 2), LocalDate.of(2027, 2, 10)),
                new Project("Control Valve Housing Batch", "RiverBend Flow", "A. Menon", "At Risk", 38,
                        LocalDate.of(2026, 10, 28), LocalDate.of(2027, 1, 8)),
                new Project("Sensor Mount Enclosure Kit", "NorthPeak Systems", "D. Kulkarni", "Completed", 100,
                        LocalDate.of(2026, 8, 15), LocalDate.of(2026, 12, 10)),
                new Project("Conveyor Gearbox Retrofit", "SilverLine Logistics", "R. Verma", "Planning", 15,
                        LocalDate.of(2026, 12, 18), LocalDate.of(2027, 3, 22))
            ));
        }

        if (notifications.count() == 0) {
            notifications.saveAll(List.of(
                new Notification("Material ETA shifted", "Alloy stock for Control Valve Housing moved by 18 hours.",
                        "warning", false, LocalDateTime.now().minusMinutes(42)),
                new Notification("QA batch cleared", "Sensor Mount Enclosure Kit passed final dimensional inspection.",
                        "success", false, LocalDateTime.now().minusHours(3)),
                new Notification("Schedule review booked", "Conveyor Gearbox Retrofit kickoff set for next Monday.",
                        "info", false, LocalDateTime.now().minusHours(7)),
                new Notification("Monthly target reached", "Line B reached 98% of its planned weekly output.",
                        "success", true, LocalDateTime.now().minusDays(1))
            ));
        }
    }
}
