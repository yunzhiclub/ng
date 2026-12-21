import {Component, Injectable, signal} from '@angular/core';
import {
  YzPageComponent,
  YzSizeComponent,
  YzUploaderComponent,
  YzUploaderService
} from '@yunzhi/ng-common';
@Injectable()
class UploaderService extends YzUploaderService {}

@Component({
  imports: [YzPageComponent, YzSizeComponent, YzUploaderComponent],
  providers: [{provide: YzUploaderService, useClass: UploaderService}],
  template: `
      <div class="row text-center">
        <button type="button" class="btn btn-sm btn-primary" (click)="onToggleShowUploader()">toggle上传组件</button>
      </div>

      @if (showUploader()) {
        <yz-uploader
          (beUpload)="onUploaded()"
          (beClose)="onUploaderClose()"></yz-uploader>
      }
      <yz-size [size]="20" (beChange)="onSizeChange($event)"></yz-size>
      <h1>hello {{ page }}</h1>

      <yz-page [totalElements]="200" [page]="page" (changePage)="onPageChange($event)"></yz-page>
  `
})
export class DashboardComponent {
  page = 0;

  showUploader = signal(false);

  onUploaderClose() {
    this.showUploader.set(false);
  }

  onUploaded() {
    this.showUploader.set(false);
  }

  onPageChange(page: number) {
    this.page = page;
  }

  onSizeChange(size: number): void {
    console.log('size change', size);
  }

  onToggleShowUploader() {
    this.showUploader.update(v => !v);
  }
}
