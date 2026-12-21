import {Component} from '@angular/core';
import {Routes} from '@angular/router';
import {DashboardComponent} from './dashboard.component';

@Component({
  template: '<h1>模板页</h1><p>页面内容显示在主题导航下方。</p>'
})
class ThemePageComponent {}

export const routes: Routes = [
  {path: '', pathMatch: 'full', redirectTo: 'dashboard'},
  {path: 'dashboard', component: DashboardComponent, data: {title: '首页'}},
  {
    path: 'user',
    loadComponent: () => import('./user/user.component').then(m => m.UserComponent),
    data: {title: '用户'}
  },
  {path: 'theme', component: ThemePageComponent, data: {title: '模板页'}},
  {path: 'sub/dashboard', component: DashboardComponent, data: {title: '父子菜单 / 首页'}},
  {path: 'sub/theme', component: ThemePageComponent, data: {title: '父子菜单 / 模板页'}}
];
