import { Component, ElementRef, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges, ViewChild } from '@angular/core';
import { Itodo } from '../../model/todo';
import { uuidService } from '../../services/uuid.service';

@Component({
  selector: 'app-todo-form',
  templateUrl: './todo-form.component.html',
  styleUrls: ['./todo-form.component.scss']
})
export class TodoFormComponent implements OnInit , OnChanges{
  isInEditMode : boolean =false
@ViewChild('todoItem') todoItem !: ElementRef
@ViewChild('isCompleted') isCompleted !: ElementRef
@Output()emitNewTodo :EventEmitter<Itodo>= new EventEmitter<Itodo>()
@Output()emitUpdatedTodo : EventEmitter<Itodo>=new EventEmitter<Itodo>()

@Input()getEditobj!:Itodo


  constructor(
    private _uuidservice : uuidService
  ) {}
ngOnChanges(changes:SimpleChanges):void{
  console.log(changes)

  if (!!changes['getEditobj'].currentValue) {
    this.isInEditMode=true
    this.todoItem.nativeElement.value = this.getEditobj.todoItem
    this.isCompleted.nativeElement.value = this .getEditobj.isCompleted
  }
}
  
  ngOnInit(): void {
  }
  onTodoAdd(){
    let New_Todo : Itodo ={
      todoItem : this.todoItem.nativeElement.value,
      isCompleted: this.isCompleted.nativeElement.value =='true'? true:false,
      todoid:this._uuidservice.uuid()
    }
    
    this.todoItem.nativeElement.value =''
    this.isCompleted.nativeElement.value ='true'
    this.emitNewTodo.emit(New_Todo)
    console.log(New_Todo)
  }



onUpdate (){

let UPDATE_OBJ :Itodo={
todoItem:this.todoItem.nativeElement.value,
isCompleted:this.isCompleted.nativeElement.value,
todoid: this.getEditobj.todoid
}

this.emitUpdatedTodo.emit(UPDATE_OBJ)
this.todoItem.nativeElement.value=''
this.isCompleted.nativeElement.value=''
this.isInEditMode=false
}

}
