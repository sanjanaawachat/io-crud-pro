import { Component, OnInit } from '@angular/core';
import { Itodo } from '../../models/Itodo';
import { SnackbarService } from '../../services/snackbar.service';

@Component({
  selector: 'app-todo-dashboard',
  templateUrl: './todo-dashboard.component.html',
  styleUrls: ['./todo-dashboard.component.scss']
})
export class TodoDashboardComponent implements OnInit {
  edittodoobj!: Itodo;

  todoArr = [
    {
      todoId: '1',
      todoItem: 'html',
      isCompleted: true
    },
    {
      todoId: '2',
      todoItem: 'css',
      isCompleted: true
    },
    {
      todoId: '3',
      todoItem: 'angular',
      isCompleted: true
    },
    {
      todoId: '4',
      todoItem: 'react',
      isCompleted: true
    },
    {
      todoId: '5',
      todoItem: 'bootstrap',
      isCompleted: true
    }
  ]
  constructor(private _snackbarService: SnackbarService) { }

  ngOnInit(): void {

  }
  onaddtodo(todo: Itodo) {
    this.todoArr.unshift(todo);
    this._snackbarService.openSnackBar(
      'Todo ADD Successfully',
      'Close'
    );

  }
  onedittodo(todo: any) {
    this.edittodoobj = todo;
  }

  onupdatetodo(updatedObj: Itodo) {

    let getIndex = this.todoArr.findIndex(
      todo => todo.todoId === updatedObj.todoId
    );

    this.todoArr[getIndex] = updatedObj;

    this._snackbarService.openSnackBar(
      'Todo UPDATED Successfully',
      'Close'
    );
  
  }

  getremoveId(id: string) {
    let getIndex = this.todoArr.findIndex(t => t.todoId === id);
    console.log(getIndex);
    this.todoArr.splice(getIndex, 1);
    this._snackbarService.openSnackBar(
      'Todo REMOVE Successfully',
      'Close'
    );
  }
}
