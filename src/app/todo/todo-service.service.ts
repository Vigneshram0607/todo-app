import { Injectable } from '@angular/core';
import { Todo } from './todo-interfaces';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class TodoServiceService {
  private todoItems: Todo[] = [
    { "id": 0, "item": "aegaeg", "completed": false }, 
    { "id": 1, "item": "sgesg", "completed": false }, 
    { "id": 2, "item": "sehgsegh", "completed": false }
  ];

  private todoItemIdSubject: BehaviorSubject<number> = new BehaviorSubject(this.todoItems.length);
  private todoItemId$: Observable<number> = this.todoItemIdSubject.asObservable();



  constructor() { }

  addTodoItem(todoItem: Todo) {
    console.log(todoItem);

    // Push to todo Item arr
    this.todoItems.push(todoItem);

    // increment the todo item id counter
    this.setTodoItemId(this.getTodoItemId() + 1);
  }

  getTodoItemId(): number {
    return this.todoItemIdSubject.getValue();
  }

  setTodoItemId(id: number) {
    this.todoItemIdSubject.next(id);
  }

  getTodoItems(): Todo[] {
    return this.todoItems;
  }


}
