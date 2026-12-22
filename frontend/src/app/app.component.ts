import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { finalize } from 'rxjs';
import { TaskService } from './services/task.service';
import { Task } from './models/task.model';

@Component({ selector: 'app-root', standalone: true, imports: [CommonModule, ReactiveFormsModule], templateUrl: './app.component.html', styleUrl: './app.component.css' })
export class AppComponent {
  private readonly fb = inject(FormBuilder);
  private readonly taskService = inject(TaskService);
  readonly taskForm = this.fb.nonNullable.group({ title: ['', [Validators.required, Validators.maxLength(200)]], description: ['', Validators.maxLength(2000)] });
  tasks: Task[] = [];
  loading = false;
  error = '';

  constructor() { this.loadTasks(); }

  loadTasks(): void {
    this.error = '';
    this.taskService.getTasks().subscribe({ next: tasks => this.tasks = tasks, error: () => this.error = 'Unable to load tasks. Is the backend running?' });
  }

  submit(): void {
    if (this.taskForm.invalid) { this.taskForm.markAllAsTouched(); return; }
    this.loading = true; this.error = '';
    const value = this.taskForm.getRawValue();
    this.taskService.createTask({ title: value.title.trim(), description: value.description.trim() }).pipe(finalize(() => this.loading = false)).subscribe({
      next: task => { this.tasks = [task, ...this.tasks]; this.taskForm.reset({ title: '', description: '' }); },
      error: err => this.error = err?.error?.message ?? 'Unable to create task. Please try again.'
    });
  }

  deleteTask(id: number): void {
  if (!confirm('Are you sure you want to delete this task?')) {
    return;
  }

  this.error = '';

  this.taskService.deleteTask(id).subscribe({
    next: () => {
      this.tasks = this.tasks.filter(task => task.id !== id);
    },
    error: err => {
      this.error = err?.error?.message ?? 'Unable to delete task. Please try again.';
    }
  });
}
}
