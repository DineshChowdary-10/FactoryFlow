package com.factoryflow.service;

import com.factoryflow.entity.Project;
import com.factoryflow.exception.ResourceNotFoundException;
import com.factoryflow.repository.ProjectRepository;
import java.util.List;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

@Service
public class ProjectService {

    private final ProjectRepository projectRepository;

    public ProjectService(ProjectRepository projectRepository) {
        this.projectRepository = projectRepository;
    }

    public List<Project> getAllProjects() {
        return projectRepository.findAll(Sort.by(Sort.Direction.DESC, "id"));
    }

    public Project getProjectById(Long id) {
        return projectRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Project not found with id: " + id));
    }

    public Project createProject(Project project) {
        project.setId(null);
        if (project.getProgress() == null) {
            project.setProgress(0);
        }
        return projectRepository.save(project);
    }

    public Project updateProject(Long id, Project updated) {
        Project existing = getProjectById(id);
        existing.setProjectName(updated.getProjectName());
        existing.setCustomerName(updated.getCustomerName());
        existing.setOwner(updated.getOwner());
        existing.setStatus(updated.getStatus());
        existing.setProgress(updated.getProgress() == null ? 0 : updated.getProgress());
        existing.setStartDate(updated.getStartDate());
        existing.setDueDate(updated.getDueDate());
        return projectRepository.save(existing);
    }

    public void deleteProject(Long id) {
        Project existing = getProjectById(id);
        projectRepository.delete(existing);
    }
}
