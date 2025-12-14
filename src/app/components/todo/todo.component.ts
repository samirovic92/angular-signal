import {Component, input, output} from '@angular/core';
import {Todo} from '../../models/Todo';

@Component({
  selector: 'app-todo',
  templateUrl: './todo.component.html',
  styleUrls: ['./todo.component.css']
})
export class TodoComponent {
  todos = input.required<Todo[]>();
  uncompletedTodosCount = input.required<number>();
  todoDeleted = output<number>();
  todoCompleted = output<number>();

  deleteTodo(todoId: number) {
    this.todoDeleted.emit(todoId);
  }
  completeTodo(todoId: number) {
    this.todoCompleted.emit(todoId);
  }

}
