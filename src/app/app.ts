import {Component, computed, effect, inject, signal} from '@angular/core';
import {RouterOutlet} from '@angular/router';
import {TodoComponent} from './components/todo/todo.component';
import {TodoStore} from './store/todo.store';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.css',
  imports: [RouterOutlet, TodoComponent],
})
export class App {
  store = inject(TodoStore);

  greeting = signal('Hello');
  name = signal('World !!');
  title = computed(() => this.greeting() + ' ' + this.name());

  constructor() {
    this.store.loadTodos();
    effect(() => console.log('the title has changed : ' + this.title()));
  }

  deleteTodo(todoId: number) {
    this.store.deleteTodo(todoId);
  }
  completeTodo(todoId: number) {
    this.store.completeTodo(todoId);
  }
}
