import {Component, OnInit, signal} from '@angular/core';
import {PaginatedResponse} from '../../../model/UserData';
import {UserService} from '../../../services/user.service';
import {CurrencyPipe} from '@angular/common';
import {User} from '../../../model/User';
import {ModalComponent} from '../generic-modal/generic-modal.component';
import {UserUpdateFormComponent} from '../user-update-form/user-update-form.component';
import {GenericConfirmationModalComponent} from '../generic-confirmation-modal/generic-confirmation-modal.component';

@Component({
  selector: 'app-customers-table',
  standalone: true,
  imports: [
    CurrencyPipe,
    ModalComponent,
    UserUpdateFormComponent,
    GenericConfirmationModalComponent
  ],
  templateUrl: './customers-table.component.html',
  styleUrl: './customers-table.component.scss'
})
export class CustomersTableComponent implements OnInit {

  isModalOpen = false;

  isDeleteConfirmOpen = false;
  userToDeleteId: number | null = null;
  userToDeleteName: string | null = null;

  selectedUser = signal<User | null>(null);

  usersResponse: PaginatedResponse = {
    content: [],
    pageable: {
      pageNumber: 0,
      pageSize: 0,
      offset: 0,
      paged: false,
      unpaged: true,
      sort: {
        empty: true,
        sorted: false,
        unsorted: true,
      },
    },
    last: true,
    totalPages: 0,
    totalElements: 0,
    first: true,
    size: 0,
    number: 0,
    sort: {
      empty: true,
      sorted: false,
      unsorted: true,
    },
    numberOfElements: 0,
    empty: true,
  };

  errorMessage = '';

  constructor(private userService: UserService) {
  }

  ngOnInit() {
    this.getUsers(1, 10);
  }

  private getUsers(page?: number, pageSize?: number) {
    this.userService.getAllUsers(page, pageSize).subscribe({
      next: data => {
        this.usersResponse = data;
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
