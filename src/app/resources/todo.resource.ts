import {inject, Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';
import { Todo } from '../models/Todo';

@Injectable({
  providedIn: 'root',
})
export class TodoResource {
  private url: string = 'https://jsonplaceholder.typicode.com/todos';
  private httpClient: HttpClient = inject(HttpClient);

  getTodos(): Observable<Todo[]>{
    return this.httpClient.get<Todo[]>(this.url);
  }
}
