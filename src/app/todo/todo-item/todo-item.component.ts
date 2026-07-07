import { Component, Input, OnInit } from '@angular/core';
import { Todo } from '../todo-interfaces';

@Component({
  selector: 'app-todo-item',
  templateUrl: './todo-item.component.html',
  styleUrls: ['./todo-item.component.scss']
})
export class TodoItemComponent implements OnInit {
  @Input() todoItemIP!: Todo;

  constructor() { }

  ngOnInit(): void {
  }

}
