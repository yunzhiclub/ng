import {ChangeDetectionStrategy} from '@angular/core';
import {Component} from '@angular/core';

/**
 * @deprecated 请使用 YzModal
 * 蒙板
 */
@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: true,
  selector: 'yz-mask',
  templateUrl: './yz-mask.component.html',
  styleUrls: ['./yz-mask.component.scss']
})
export class YzMaskComponent {

  constructor() {
  }
}
