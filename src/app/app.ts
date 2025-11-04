import { Component, computed, signal } from '@angular/core';
import { TaskForm } from './components/task-form/task-form';

@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  //protected readonly title = signal('task-manager-app');
  private tasks = this.task.tasks;

  todoItems = computed(() => {
    const tasks = this.tasks();
    return tasks.filter((x) => x.status === 'Todo');
  });

  inProgressItems = computed(() => {
    const tasks = this.tasks();
    return tasks.filter((x) => x.status === 'InProgress');
  });

  completedItems = computed(() => {
    const tasks = this.tasks();
    return tasks.filter((x) => x.status === 'Completed');
  });
}
