#include <iostream>
#include <vector>
#include <string>
#include <algorithm>

class Task {
private:
    int id;
    std::string title;
    std::string priority;
    bool completed;

public:
    Task(int id, const std::string& title, const std::string& priority)
        : id(id), title(title), priority(priority), completed(false) {}

    int getId() const { return id; }
    std::string getTitle() const { return title; }
    std::string getPriority() const { return priority; }
    bool isCompleted() const { return completed; }

    void markCompleted() {
        completed = true;
    }

    void print() const {
        std::string status = completed ? "[DONE]" : "[PENDING]";
        std::cout << status << " #" << id << ": " << title
                  << " (Priority: " << priority << ")\n";
    }
};

class TaskManager {
private:
    std::vector<Task> tasks;
    int nextId = 1;

public:
    void addTask(const std::string& title, const std::string& priority) {
        tasks.emplace_back(nextId++, title, priority);
    }

    bool completeTask(int id) {
        for (auto& task : tasks) {
            if (task.getId() == id) {
                task.markCompleted();
                return true;
            }
        }
        return false;
    }

    void printTasksByPriority(const std::string& priority) const {
        std::cout << "--- Tasks (" << priority << " Priority) ---\n";
        for (const auto& task : tasks) {
            if (task.getPriority() == priority) {
                task.print();
            }
        }
    }

    void printAllTasks() const {
        std::cout << "--- Current Task List ---\n";
        for (const auto& task : tasks) {
            task.print();
        }
    }
};

int main() {
    TaskManager manager;
    manager.addTask("Initialize Git repository", "High");
    manager.addTask("Create React frontend component", "Medium");
    manager.addTask("Add C++ CLI module", "High");

    manager.completeTask(1);
    manager.printAllTasks();

    std::cout << "\n";
    manager.printTasksByPriority("High");

    return 0;
}
