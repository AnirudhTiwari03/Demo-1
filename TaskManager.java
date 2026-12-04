import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

public class TaskManager {

    static class Task {
        private int id;
        private String title;
        private String priority;
        private boolean completed;

        public Task(int id, String title, String priority) {
            this.id = id;
            this.title = title;
            this.priority = priority;
            this.completed = false;
        }

        public int getId() { return id; }
        public String getTitle() { return title; }
        public String getPriority() { return priority; }
        public boolean isCompleted() { return completed; }

        public void markCompleted() {
            this.completed = true;
        }

        @Override
        public String toString() {
            String status = completed ? "[DONE]" : "[PENDING]";
            return String.format("%s #%d: %s (Priority: %s)", status, id, title, priority);
        }
    }

    private List<Task> tasks = new ArrayList<>();
    private int nextId = 1;

    public void addTask(String title, String priority) {
        tasks.add(new Task(nextId++, title, priority));
    }

    public boolean completeTask(int id) {
        for (Task task : tasks) {
            if (task.getId() == id) {
                task.markCompleted();
                return true;
            }
        }
        return false;
    }

    public List<Task> getTasksByPriority(String priority) {
        return tasks.stream()
                .filter(t -> t.getPriority().equalsIgnoreCase(priority))
                .collect(Collectors.toList());
    }

    public void printAllTasks() {
        System.out.println("--- Current Task List ---");
        for (Task task : tasks) {
            System.out.println(task);
        }
    }

    public static void main(String[] args) {
        TaskManager manager = new TaskManager();
        manager.addTask("Initialize Git repository", "High");
        manager.addTask("Create React frontend component", "Medium");
        manager.addTask("Push code to GitHub", "High");

        manager.completeTask(1);
        manager.printAllTasks();
    }
}
