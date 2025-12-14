import {Component, computed, effect, inject, signal, WritableSignal} from '@angular/core';
import {RouterOutlet} from '@angular/router';
import {TodoComponent} from './components/todo.component/todo.component';
import {TodoService} from './services/todo.service';
import {Todo} from './models/Todo';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.css',
  imports: [RouterOutlet, TodoComponent],
})
export class App {
  todoService: TodoService = inject(TodoService);

  todos: WritableSignal<Todo[]> = signal([]);
  greeting = signal('Hello');
  name = signal('World !!');
  title = computed(() => this.greeting() + ' ' + this.name());

  constructor() {
    const list = this.todoService.getTodos();
    effect(() => this.todos.set(list()));
    effect(() => console.log('the title has changed : ' + this.title()));
  }

  deleteTodo(todoId: number) {
    this.todos.update(list => list.filter(todo => todo.id !== todoId));
  }
  completeTodo(todoId: number) {
    this.todos.update(list => list.map(todo => todo.id === todoId ? {...todo, completed: true} : todo));
  }
}
