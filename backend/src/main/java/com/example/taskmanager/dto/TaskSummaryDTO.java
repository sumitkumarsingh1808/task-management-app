package com.example.taskmanager.dto;

/**
 * Aggregated counts used by the dashboard summary endpoint.
 */
public class TaskSummaryDTO {

    private long total;
    private long completed;
    private long pending;
    private long highPriority;
    private long mediumPriority;
    private long lowPriority;

    public TaskSummaryDTO() {
    }

    public TaskSummaryDTO(long total, long completed, long pending,
                          long highPriority, long mediumPriority, long lowPriority) {
        this.total = total;
        this.completed = completed;
        this.pending = pending;
        this.highPriority = highPriority;
        this.mediumPriority = mediumPriority;
        this.lowPriority = lowPriority;
    }

    public long getTotal() { return total; }
    public void setTotal(long total) { this.total = total; }

    public long getCompleted() { return completed; }
    public void setCompleted(long completed) { this.completed = completed; }

    public long getPending() { return pending; }
    public void setPending(long pending) { this.pending = pending; }

    public long getHighPriority() { return highPriority; }
    public void setHighPriority(long highPriority) { this.highPriority = highPriority; }

    public long getMediumPriority() { return mediumPriority; }
    public void setMediumPriority(long mediumPriority) { this.mediumPriority = mediumPriority; }

    public long getLowPriority() { return lowPriority; }
    public void setLowPriority(long lowPriority) { this.lowPriority = lowPriority; }
}
