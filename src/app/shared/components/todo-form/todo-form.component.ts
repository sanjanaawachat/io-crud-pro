import { Component, ElementRef, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges, ViewChild } from '@angular/core';
import { Itodo } from '../../models/Itodo';

@Component({
  selector: 'app-todo-form',
  templateUrl: './todo-form.component.html',
  styleUrls: ['./todo-form.component.scss']
})
export class TodoFormComponent implements OnChanges {

  @Input() editObj!: Itodo;
  @ViewChild('todoItem') todoItem !: ElementRef;
  @ViewChild('ISCOMPLETED') ISCOMPLETED !: ElementRef;

  @Input() editobjpatch!: Itodo;
  @Output() emitnewtodo: EventEmitter<Itodo> = new EventEmitter<Itodo>();
  @Output() emitupdatetodo: EventEmitter<Itodo> = new EventEmitter<Itodo>();


  IsinEDITMODE: boolean = false;

  constructor() { }
  ngOnChanges(changes: SimpleChanges): void {

    if (!!changes['editobjpatch'].currentValue) {
      this.IsinEDITMODE = true;
      this.todoItem.nativeElement.value = this.editobjpatch.todoItem;
      this.ISCOMPLETED.nativeElement.value = this.editobjpatch.isCompleted;

    }
  }

  onaddtodo() {
    let addObj: Itodo = {
      todoItem: this.todoItem.nativeElement.value,
      isCompleted: this.ISCOMPLETED.nativeElement.value === 'true',
      todoId: Date.now().toString()
    }
    console.log(addObj);
    this.emitnewtodo.emit(addObj);
    this.todoItem.nativeElement.value = '';
    this.ISCOMPLETED.nativeElement.value = '';
  }
  onupdatetodo() {

    let updatedObj: Itodo = {

      todoId: this.editObj.todoId,

      todoItem: this.todoItem.nativeElement.value,

      isCompleted: this.ISCOMPLETED.nativeElement.value === 'true'
    };

    this.emitupdatetodo.emit(updatedObj);
    this.todoItem.nativeElement.value = '';
    this.ISCOMPLETED.nativeElement.value = '';
    this.IsinEDITMODE = false;
  }

}
