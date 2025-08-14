import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Task } from '../models/task';

@Injectable({
  providedIn: 'root'
})
export class TaskServices {

  private apiUrl = 'http://localhost:8080/task';

  constructor(private http: HttpClient ) {}

  // el metodo : tiene que devolver un tipo de dato Observable y lo trae en arreglo
  getTask() : Observable<Task[]>{
    return this.http.get<Task[]>(this.apiUrl);
  }
  createTask(task:Task):Observable<Task>{
    return this.http.post<Task>(this.apiUrl, task);
  }
  updateTask(task: Task): Observable<Task>{
    return this.http.put<Task>(`${this.apiUrl}/${task.id}`, task);
  }
  deleteTask(id: Number):Observable<void>{
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}

