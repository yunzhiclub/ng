import {ChangeDetectionStrategy} from '@angular/core';
import {CommonModule} from '@angular/common';
import {Component, input} from '@angular/core';

/**
 * 弹出框
 */
@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: true,
  selector: 'yz-modal',
  templateUrl: './yz-modal.component.html',
  styleUrls: ['./yz-modal.component.scss'],
  imports: [
    CommonModule
  ]
})
export class YzModalComponent {
  size = input('md');

  width = input('30%');

  constructor() {
  }

}
