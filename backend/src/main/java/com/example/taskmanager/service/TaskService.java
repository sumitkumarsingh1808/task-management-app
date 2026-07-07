package com.example.taskmanager.service;

import com.example.taskmanager.dto.TaskRequestDTO;
import com.example.taskmanager.dto.TaskResponseDTO;
import com.example.taskmanager.dto.TaskSummaryDTO;
import com.example.taskmanager.exception.ResourceNotFoundException;
import com.example.taskmanager.model.Priority;
import com.example.taskmanager.model.Status;
import com.example.taskmanager.model.Task;
import com.example.taskmanager.repository.TaskRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class TaskService {

    private final TaskRepository taskRepository;

    public TaskService(TaskRepository taskRepository) {
        this.taskRepository = taskRepository;
    }

    public List<TaskResponseDTO> getTasks(Status status, Priority priority) {
        List<Task> tasks;
        if (status != null && priority != null) {
            tasks = taskRepository.findByStatusAndPriority(status, priority);
        } else if (status != null) {
            tasks = taskRepository.findByStatus(status);
        } else if (priority != null) {
            tasks = taskRepository.findByPriority(priority);
        } else {
            tasks = taskRepository.findAll();
        }
        return tasks.stream().map(this::toResponse).collect(Collectors.toList());
    }

    public TaskResponseDTO getTaskById(Long id) {
        Task task = findOrThrow(id);
        return toResponse(task);
    }

    public TaskResponseDTO createTask(TaskRequestDTO request) {
        Task task = new Task();
        task.setTitle(request.getTitle());
        task.setDescription(request.getDescription());
        task.setDueDate(request.getDueDate());
        task.setPriority(request.getPriority() != null ? request.getPriority() : Priority.MEDIUM);
        task.setStatus(request.getStatus() != null ? request.getStatus() : Status.PENDING);
        return toResponse(taskRepository.save(task));
    }

    public TaskResponseDTO updateTask(Long id, TaskRequestDTO request) {
        Task task = findOrThrow(id);
        task.setTitle(request.getTitle());
        task.setDescription(request.getDescription());
        task.setDueDate(request.getDueDate());
        if (request.getPriority() != null) {
            task.setPriority(request.getPriority());
        }
        if (request.getStatus() != null) {
            task.setStatus(request.getStatus());
        }
        return toResponse(taskRepository.save(task));
    }

    public TaskResponseDTO toggleStatus(Long id) {
        Task task = findOrThrow(id);
        task.setStatus(task.getStatus() == Status.COMPLETED ? Status.PENDING : Status.COMPLETED);
        return toResponse(taskRepository.save(task));
    }

    public void deleteTask(Long id) {
        Task task = findOrThrow(id);
        taskRepository.delete(task);
    }

    public TaskSummaryDTO getSummary() {
        long total = taskRepository.count();
        long completed = taskRepository.countByStatus(Status.COMPLETED);
        long pending = taskRepository.countByStatus(Status.PENDING);
        long high = taskRepository.countByPriority(Priority.HIGH);
        long medium = taskRepository.countByPriority(Priority.MEDIUM);
        long low = taskRepository.countByPriority(Priority.LOW);
        return new TaskSummaryDTO(total, completed, pending, high, medium, low);
    }

    // ===== Helpers =====

    private Task findOrThrow(Long id) {
        return taskRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Task not found with id: " + id));
    }

    private TaskResponseDTO toResponse(Task task) {
        TaskResponseDTO dto = new TaskResponseDTO();
        dto.setId(task.getId());
        dto.setTitle(task.getTitle());
        dto.setDescription(task.getDescription());
        dto.setDueDate(task.getDueDate());
        dto.setPriority(task.getPriority());
        dto.setStatus(task.getStatus());
        dto.setCreatedAt(task.getCreatedAt());
        dto.setUpdatedAt(task.getUpdatedAt());
        return dto;
    }
}
