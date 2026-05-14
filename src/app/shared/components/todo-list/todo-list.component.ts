import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Itodo } from '../../model/todo';

@Component({
  selector: 'app-todo-list',
  templateUrl: './todo-list.component.html',
  styleUrls: ['./todo-list.component.scss']
})
export class TodoListComponent implements OnInit {

@Input()getTodos !:Array<Itodo> 
@Output() emitRemoveId : EventEmitter<string>= new EventEmitter<string>()
@Output() emitEditTodo : EventEmitter<Itodo>= new EventEmitter<Itodo>()

  constructor() { }

  ngOnInit(): void {
  }

onEdit(EditTodo:Itodo){
console.log(EditTodo)
this.emitEditTodo.emit(EditTodo)

}

 
onTodoRemove(todoid: string){
  console.log(todoid)
  this.emitRemoveId.emit(todoid)
}
}
