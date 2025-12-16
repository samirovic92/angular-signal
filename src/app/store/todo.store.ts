import {Todo} from '../models/Todo';
import {patchState, signalStore, withComputed, withHooks, withMethods, withState} from '@ngrx/signals';
import {computed, inject} from '@angular/core';
import {TodoService} from '../services/todo.service';
import {lastValueFrom} from 'rxjs';

type TodoState = {
  todos: Todo[];
  isLoading: boolean;
  filter: 'all' | 'completed' | 'pending';
}

const initialState: TodoState = {
  todos: [],
  isLoading: false,
  filter: 'all'
}

export const TodoStore = signalStore(
  {providedIn: 'root'},
  withState(initialState),
  withMethods((store, todoService = inject(TodoService)) => ({
      async loadTodos() {
        patchState(store, {isLoading: true});
        const todos = await lastValueFrom(todoService.getTodos());
        patchState(store, {todos: todos, isLoading: false})
      },

      deleteTodo(todoId: number) {
        patchState(store, (state) => ({
            todos: state.todos.filter(todo => todo.id !== todoId)
          })
        )
      },

      completeTodo(todoId: number) {
        patchState(store, (state) => ({
            todos: state.todos.map(todo => todo.id === todoId ? {...todo, completed: true} : todo)
          })
        );
      }
    })
  ),
  withComputed((state) => ({
     unCompletedTodosCount : computed(() => {
       return state.todos().filter(todo => !todo.completed).length;
     })
    })
  ),
  withHooks({
    onInit(store) {
      store.loadTodos();
    }
  })
)
