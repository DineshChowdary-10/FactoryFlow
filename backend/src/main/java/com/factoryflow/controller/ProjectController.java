package com.factoryflow.controller;

import com.factoryflow.entity.Project;
import com.factoryflow.service.ProjectService;
import jakarta.validation.Valid;
import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/projects")
public class ProjectController {

    private final ProjectService service;

    public ProjectController(ProjectService service) {
        this.service = service;
    }

    @GetMapping
    public List<Project> listAll() {
        return service.getAllProjects();
    }

    @GetMapping("/{id}")
    public Project findOne(@PathVariable Long id) {
        return service.getProjectById(id);
    }

    @PostMapping
    public ResponseEntity<Project> add(@Valid @RequestBody Project project) {
        return ResponseEntity.status(HttpStatus.CREATED).body(service.createProject(project));
    }

    @PutMapping("/{id}")
    public Project modify(@PathVariable Long id, @Valid @RequestBody Project project) {
        return service.updateProject(id, project);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> remove(@PathVariable Long id) {
        service.deleteProject(id);
        return ResponseEntity.noContent().build();
    }
}
