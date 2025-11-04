import { Component, computed } from '@angular/core';
import { TaskItem } from '../../models/task-item.model';
import { Task } from '../../services/task';

@Component({
  selector: 'app-task-list-item',
  imports: [],
  templateUrl: './task-list-item.html',
  styleUrl: './task-list-item.css',
})
export class TaskListItem {
  statusValues = ['Todo', 'InProgress', 'Completed'];

  action = computed(() => {
    const taskItemValue = this.taskItem();
    return this.statusValues.filter((x) => taskItemValue.status !== x);
  });

  markAs(text: string, updatedStatus: string) {
    this.task.markAsStatus(text, updatedStatus);
  }
}
