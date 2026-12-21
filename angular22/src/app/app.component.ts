import {ChangeDetectionStrategy} from '@angular/core';
import {Component, Injectable} from '@angular/core';
import {BasicComponent, ThemeService, YzMenu} from '@yunzhi/ng-theme';
import {map, Observable} from 'rxjs';
import {HttpClient} from '@angular/common/http';
import {RouterOutlet} from '@angular/router';

@Injectable()
export class MyThemeService extends ThemeService {
  public constructor(private httpClient: HttpClient) {
    super();
  }

  /**
   * 获取当前登录用户
   */
  override getCurrentLoginUser$(): Observable<{name: string}> {
    return this.httpClient.get<string>('/user/getCurrentUsername').pipe(map(v => {
      return {name: v};
    }))
  }

  /**
   * 获取菜单
   */
  override getMenus(): Observable<YzMenu[]> {
    console.log('重此getMenus()实现自定义菜单');
    return new Observable(subscribe => {
      subscribe.next([{
        name: '首页',
        url: 'dashboard',
        icon: 'fa fa-tachometer-alt',
      }, {
        name: '用户',
        url: 'user',
        icon: 'fa fa-users',
      }, {
        name: '父子菜单',
        url: '',
        icon: 'fa fa-tachometer-alt',
        children: [{
          name: '首页',
          url: 'sub/dashboard',
          icon: 'fa fa-tachometer-alt',
        }, {
          name: '模板页',
          url: 'sub/theme',
          icon: 'fa fa-tachometer-alt',
        }]
      }, {
        name: '模板页',
        url: 'theme',
        icon: 'fa fa-tachometer-alt',
      }]);
      subscribe.complete();
    });
  }
}

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  selector: 'app-root',
  imports: [BasicComponent, RouterOutlet],
  template: '<theme-basic><router-outlet /></theme-basic>',
  providers: [{provide: ThemeService, useClass: MyThemeService}]
})
export class AppComponent {
  title = 'angular22';
}
