import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Itodo } from '../../models/Itodo';

@Component({
  selector: 'app-todo-list',
  templateUrl: './todo-list.component.html',
  styleUrls: ['./todo-list.component.scss']
})
export class TodoListComponent implements OnInit {
  @Input() gettodolist!: Array<Itodo>;

  @Output() emitedittodo: EventEmitter<Itodo> = new EventEmitter<Itodo>();
  edittodo!: Itodo;

  @Output() emitremovetodo: EventEmitter<string> = new EventEmitter<string>();
  @Input() editobjpatch!: any;

  constructor() { }

  ngOnInit(): void {
  }

  onremovetodo(id: string) {

    // this.emitremovetodo.emit(id);
    console.log(id);



    let getpassword = prompt("password")
    if (getpassword === "12345") {
      this.emitremovetodo.emit(id);

    } else {
      alert('invalid password plz try again')
    }
  }


  onedittodo(todo: Itodo) {
    this.edittodo = todo;
    console.log(todo);
    this.emitedittodo.emit(todo);
  }
}
