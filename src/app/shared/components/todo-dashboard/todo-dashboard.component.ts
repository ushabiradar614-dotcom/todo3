import { Component, OnInit } from '@angular/core';
import { Itodo } from '../../model/todo';
import { snackBarService } from '../../services/mat.service';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-todo-dashboard',
  templateUrl: './todo-dashboard.component.html',
  styleUrls: ['./todo-dashboard.component.scss']
})
export class TodoDashboardComponent implements OnInit {
editTodoobj !: Itodo
   todoArr:Array<Itodo>=[
    {
    todoItem:'js',
    todoid:'123',
    isCompleted:true
    },
     {
      todoItem : 'ts',
      todoid: '124',
      isCompleted:false
    },
     {
      todoItem : 'Angular',
      todoid: '125',
      isCompleted:true
    },

  ]
  
  
  constructor(
    private _snackBar : snackBarService
  ) { } 

  ngOnInit(): void {
  }

getNewTodo(todo : Itodo){
this.todoArr.push(todo)

 this._snackBar.openSnackBar(`The new Todo ${todo.todoItem} Added Successfully !!!!`)
}


 getEditTodo(editTodo:Itodo){
console.log(editTodo);
this.editTodoobj =editTodo;


 }



getRemoveId(RemoveId:string){
 let getIndex =this.todoArr.findIndex(n => n.todoid ===RemoveId)
 this.todoArr.splice(getIndex,1)
  // this._snackBar.openSnackBar(`The todo Item ${RemoveId[0] .todoItem} Removed Successfully !!!!`)

}

 getUpdateTodo(updatedTodo:Itodo){
  let getIndex = this.todoArr.findIndex(n=> n.todoid === updatedTodo.todoid)
  this.todoArr[getIndex]=updatedTodo

  this._snackBar.openSnackBar(`The todo Item Updated Successfully !!!!`)
 }
}
