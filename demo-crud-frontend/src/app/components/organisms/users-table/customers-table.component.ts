import {Component, OnInit, signal} from '@angular/core';
import {UserService} from '../../../services/user.service';
import {User} from '../../../model/User';
import {ModalComponent} from '../generic-modal/generic-modal.component';
import {UserUpdateFormComponent} from '../user-update-form/user-update-form.component';
import {GenericConfirmationModalComponent} from '../generic-confirmation-modal/generic-confirmation-modal.component';
import {AgGridAngular} from 'ag-grid-angular';
import type {ColDef} from 'ag-grid-community';
import {
  CostumersTableCustomCellComponent
} from '../../atoms/costumers-table-custom-cell/costumers-table-custom-cell.component';

@Component({
  selector: 'app-customers-table',
  standalone: true,
  imports: [
    ModalComponent,
    UserUpdateFormComponent,
    GenericConfirmationModalComponent,
    AgGridAngular
  ],
  templateUrl: './customers-table.component.html',
  styleUrl: './customers-table.component.scss'
})
export class CustomersTableComponent implements OnInit {

  rowData: User[] = [];
  colDefs: ColDef[] = [
    {headerName: "Name", field: "name", sortable: true, flex: 1},
    {headerName: "Email", field: "email", sortable: true, flex: 1},
    {headerName: "Age", field: "age", sortable: true},
    {headerName: "Balance", field: "balance", sortable: true},
    {headerName: "Company", field: "company", sortable: true, flex: 1},
    {
      headerName: "",
      field: "",
      sortable: false,
      cellRenderer: CostumersTableCustomCellComponent,
      cellRendererParams: {
        editUserCallback: (user: User) => {
          this.editUser(user);
        },
        deleteUserCallback: (user: User) => {
          this.openDeleteConfirmation(user);
        }
      }
    },
  ];

  isModalOpen = false;

  isDeleteConfirmOpen = false;
  userToDeleteId: number | null = null;
  userToDeleteName: string | null = null;

  selectedUser = signal<User | null>(null);

  errorMessage = '';

  constructor(private userService: UserService) {
  }

  ngOnInit() {
    this.getUsers(1, 10);
  }

  private getUsers(page?: number, pageSize?: number) {
    this.userService.getAllUsers(page, pageSize).subscribe({
      next: data => {
        this.rowData = data.content;
      },
      error: (error) => this.errorMessage = error.message
    });
  }

  editUser(user: User) {
    this.selectedUser.set(user);
    this.isModalOpen = true;
  }

  closeModal() {
    this.isModalOpen = false;
    this.selectedUser.set(null);
  }

  openDeleteConfirmation(user: User) {
    this.userToDeleteId = user.id;
    this.userToDeleteName = user.name;
    this.isDeleteConfirmOpen = true;
  }

  closeDeleteConfirm() {
    this.isDeleteConfirmOpen = false;
    this.userToDeleteId = null;
    this.userToDeleteName = null;
  }

  cancelDelete() {
    this.closeDeleteConfirm();
  }

  confirmDelete() {
    if (this.userToDeleteId === null) {
      return;
    }
    const id = this.userToDeleteId;
    this.userService.deleteUser(id).subscribe({
      next: () => {
        this.getUsers(1, 10);
        this.closeDeleteConfirm();
      },
      error: () => {
        this.closeDeleteConfirm();
      }
    });
  }

  updateUser(user: User) {
    this.userService.updateUser(user)
      .subscribe({
        next: (result) => {
          this.getUsers(1, 10);
        },
        error: error => {
          console.log("couldn't update user", error);
        }
      });
    this.closeModal();
  }

  createUser($event: MouseEvent) {
    console.log($event);
  }
}
