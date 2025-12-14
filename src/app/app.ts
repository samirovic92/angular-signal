import {Component, computed, effect, inject, model, Signal, signal} from '@angular/core';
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

  todos: Signal<Todo[]>;
  greeting = signal('Hello');
  name = signal('World !!');
  title = computed(() => this.greeting() + ' ' + this.name());

  constructor() {
    effect(() => console.log('the list of todos has changed : ' + this.todos()));
    this.todos = this.todoService.getTodos();
  }
}
