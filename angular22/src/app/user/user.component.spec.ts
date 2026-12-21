import {TestBed} from '@angular/core/testing';
import {appConfig} from '../app.config';
import {UserComponent} from './user.component';

describe('用户管理', () => {
  it('通过 Mock API 保存修改、拒绝重复邮箱并删除用户', () => {
    TestBed.configureTestingModule({providers: appConfig.providers});
    const fixture = TestBed.createComponent(UserComponent);
    const component = fixture.componentInstance;
    fixture.detectChanges();
    const initial = component.users();
    expect(initial.length).toBeGreaterThan(0);
    component.edit();
    component.draft = {name: '测试用户', email: initial[0].email};
    component.save();
    expect(component.error()).toContain('邮箱已被使用');
    component.draft.email = 'test-user@example.com';
    component.save();
    component.load();
    const created = component.users().find(user => user.email === 'test-user@example.com')!;
    expect(created.name).toBe('测试用户');
    component.edit(created);
    component.draft!.name = '修改后的用户';
    component.save();
    component.load();
    fixture.detectChanges();
    expect(fixture.nativeElement.textContent).toContain('修改后的用户');
    spyOn(window, 'confirm').and.returnValue(true);
    component.remove(created);
    component.load();
    expect(component.users()).toEqual(initial);
  });
});
