import {inject, Injectable, Signal} from '@angular/core';
import {TodoResource} from '../resources/todo.resource';
import {Todo} from '../models/Todo';
import {toSignal} from '@angular/core/rxjs-interop';
import {Observable} from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class TodoService {
  private todoResource: TodoResource = inject(TodoResource);

  getTodos(): Observable<Todo[]> {
    return this.todoResource.getTodos();
  }
}
