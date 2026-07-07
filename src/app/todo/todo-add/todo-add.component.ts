import { Component, OnInit } from '@angular/core';
import { TodoServiceService } from '../todo-service.service';
import { Todo } from '../todo-interfaces';

@Component({
  selector: 'app-todo-add',
  templateUrl: './todo-add.component.html',
  styleUrls: ['./todo-add.component.scss']
})


export class TodoAddComponent implements OnInit {
  todoInput: string = '';
  
  constructor(private todoService: TodoServiceService) { }

  ngOnInit(): void {
  }

  addTodo(){
    console.log(this.todoInput);
    let todoItem:Todo = {
      id: this.todoService.getTodoItemId(),
      item:this.todoInput,
      completed:false
    }
    this.todoService.addTodoItem(todoItem);
    this.todoInput = '';
  }

}
