import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ModalComponent } from '../generic-modal/generic-modal.component';

@Component({
  selector: 'app-generic-confirmation-modal',
  standalone: true,
  imports: [CommonModule, ModalComponent],
  templateUrl: './generic-confirmation-modal.component.html',
  styleUrl: './generic-confirmation-modal.component.css'
})
export class GenericConfirmationModalComponent {
  @Input() isOpen = false;

  @Input() title: string = 'Confirm action';
  @Input() message?: string;
  @Input() confirmLabel: string = 'Confirm';
  @Input() cancelLabel: string = 'Cancel';

  @Input() disableConfirm = false;

  @Output() confirm = new EventEmitter<void>();
  @Output() cancel = new EventEmitter<void>();
  @Output() closed = new EventEmitter<void>();

  onConfirm() {
    this.confirm.emit();
  }

  onCancel() {
    this.cancel.emit();
  }

  onClose() {
    this.closed.emit();
  }
}
