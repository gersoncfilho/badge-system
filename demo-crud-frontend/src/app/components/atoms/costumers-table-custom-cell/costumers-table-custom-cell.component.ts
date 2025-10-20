import {Component} from '@angular/core';
import {ICellRendererAngularComp} from 'ag-grid-angular';
import {ICellRendererParams} from "ag-grid-community";
import {UserService} from '../../../services/user.service';
import {User} from '../../../model/User';

type ContextProps = {
  user: User,
  editUserCallback: (user: User) => void,
  deleteUserCallback: (user: User) => void,
}

@Component({
  selector: 'app-costumers-table-custom-cell',
  standalone: true,
  imports: [],
  templateUrl: './costumers-table-custom-cell.component.html',
  styleUrl: './costumers-table-custom-cell.component.css'
})
export class CostumersTableCustomCellComponent implements ICellRendererAngularComp {
  private user: User | null | undefined = null;
  private editUserCallback: ((user: User) => void) | null = null;
  private deleteUserCallback: ((user: User) => void) | null = null;

  constructor(private userService: UserService) {
  }

  agInit(params: ICellRendererParams<Required<User>, any, ContextProps>): void {
    const {cellRendererParams} = params.colDef!;
    this.editUserCallback = cellRendererParams.editUserCallback;
    this.deleteUserCallback = cellRendererParams.deleteUserCallback;
    this.user = params.data;
  }

  refresh(params: ICellRendererParams<User, any, ContextProps>): boolean {
    return false;
  }

  deleteEntry($event: MouseEvent) {
    if (this.deleteUserCallback && this.user) {
      this.deleteUserCallback(this.user);
    }
  }

  editEntry($event: MouseEvent) {
    if (this.editUserCallback && this.user) {
      this.editUserCallback(this.user);
    }
  }
}
