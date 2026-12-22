package com.factoryflow.service;

import com.factoryflow.dto.DashboardResponse;
import com.factoryflow.repository.NotificationRepository;
import com.factoryflow.repository.ProjectRepository;
import org.springframework.stereotype.Service;

@Service
public class DashboardService {

    private final ProjectRepository projectRepository;
    private final NotificationRepository notificationRepository;

    public DashboardService(ProjectRepository projectRepository,
                            NotificationRepository notificationRepository) {
        this.projectRepository = projectRepository;
        this.notificationRepository = notificationRepository;
    }

    public DashboardResponse getSummary() {
        long total = projectRepository.count();
        long completed = projectRepository.countByStatus("Completed");
        long active = projectRepository.countByStatusNot("Completed");
        long atRisk = projectRepository.countByStatus("At Risk");
        long unread = notificationRepository.countByReadFalse();

        return new DashboardResponse(
                total,
                active,
                completed,
                atRisk,
                93.4,
                98.7,
                96.2,
                unread
        );
    }
}
