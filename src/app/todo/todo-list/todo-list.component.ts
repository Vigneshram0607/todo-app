import { Component, OnInit } from '@angular/core';
import { TodoServiceService } from '../todo-service.service';
import { Todo } from '../todo-interfaces';

@Component({
  selector: 'app-todo-list',
  templateUrl: './todo-list.component.html',
  styleUrls: ['./todo-list.component.scss']
})
export class TodoListComponent implements OnInit {
  todoItems: Todo[] = this.todoService.getTodoItems();

  constructor(private todoService: TodoServiceService) { }

  ngOnInit(): void {

  }
  trackById(index: number, todoItem: Todo): number{
    return todoItem.id ;
  }

}
