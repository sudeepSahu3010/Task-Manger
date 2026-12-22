import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { CreateTaskRequest, Task } from '../models/task.model';

@Injectable({ providedIn: 'root' })
export class TaskService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = 'http://localhost:8080/api/tasks';
  private readonly apiUrlDelete = 'http://localhost:8080/api/tasks/delete';

  getTasks(): Observable<Task[]> { 
    return this.http.get<Task[]>(this.apiUrl); 
  }

  createTask(request: CreateTaskRequest): Observable<Task> { 
    return this.http.post<Task>(this.apiUrl, request); 
  }

  deleteTask(id: number) {
    return this.http.delete<void>(`${this.apiUrlDelete}/${id}`);
  }
}
