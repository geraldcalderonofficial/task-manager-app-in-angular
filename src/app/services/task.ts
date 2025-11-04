import { Injectable } from '@angular/core';
import { TaskItem } from '../models/task-item.model';

@Injectable({
  providedIn: 'root',
})
export class Task {
  tasks = signal<TaskItem[]>([]);

  addTask(task: string, status: string) {
    this.tasks.update((previousState) => {
    });
  }

  markAsStatus(text: string, updatedStatus: string) {
    this.tasks.update((existingCollection) => {
      const findTask = existingCollection.find((x) => x.task === text);
      if (findTask) {
        return [
          { task: text, status: updatedStatus },
        ];
      } else {
        return existingCollection;
      }
      return existingCollection;
    });
  }
}
