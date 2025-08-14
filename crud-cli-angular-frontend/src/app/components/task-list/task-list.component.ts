import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Task } from '../../models/task';
import { TaskServices } from '../../services/task.service';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './task-list.component.html',
  styleUrls: ['./task-list.component.scss']
})
export class TaskListComponent {
  tasks: Task[] = [];
  newTask: Task = { title: '', description: '', completed: false };
  editingTaskId: number | null = null;

  constructor(private taskService: TaskServices) {}

  ngOnInit(): void {
    this.taskService.getTask().subscribe((data) => {
      this.tasks = data;
    });
  }

    addOrUpdateTask(): void {
    if (this.editingTaskId) {
      // Modo edición
      this.taskService.updateTask({ ...this.newTask, id: this.editingTaskId })
        .subscribe((updated) => {
          // Actualiza en la lista local
          const index = this.tasks.findIndex(t => t.id === updated.id);
          if (index !== -1) {
            this.tasks[index] = updated;
          }
          this.resetForm();
        });
    } else {
      // Modo creación
      this.taskService.createTask(this.newTask).subscribe((created) => {
        this.tasks.push(created);
        this.resetForm();
      });
    }
  }

  deleteTask(id: number | undefined): void {
    if (!id) return;
    this.taskService.deleteTask(id).subscribe(() => {
      this.tasks = this.tasks.filter(t => t.id !== id);
    });
  }
   editTask(task: Task): void {
    this.newTask = { title: task.title, description: task.description, completed: task.completed };
    this.editingTaskId = task.id || null;
  }
   resetForm(): void {
    this.newTask = { title: '', description: '', completed: false };
    this.editingTaskId = null;
  }
  
  toggleCompleted(task: Task): void {
  const updatedTask = { ...task, completed: !task.completed };

  this.taskService.updateTask(updatedTask).subscribe((res) => {
    // Actualiza en la lista local para que se vea sin recargar
    const index = this.tasks.findIndex(t => t.id === res.id);
    if (index !== -1) {
      this.tasks[index] = res;
    }
  });
}
}
