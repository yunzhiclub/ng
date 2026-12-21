import {HttpClient, HttpErrorResponse} from '@angular/common/http';
import {Component, inject, signal} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {finalize, Observable} from 'rxjs';
import {User} from './user';

@Component({
  selector: 'app-user',
  imports: [FormsModule],
  templateUrl: './user.component.html'
})
export class UserComponent {
  private readonly http = inject(HttpClient);
  readonly users = signal<User[]>([]);
  readonly busy = signal(false);
  readonly error = signal('');
  draft?: Partial<User>;

  ngOnInit() {
    this.load();
  }

  load() {
    this.request(this.http.get<User[]>('/user'), users => this.users.set(users));
  }

  edit(user?: User) {
    this.error.set('');
    this.draft = {...user};
  }

  save() {
    if (!this.draft?.name?.trim() || !this.draft.email) return;
    const {id, name, email} = this.draft;
    const request = id === undefined
      ? this.http.post<User>('/user', {name, email})
      : this.http.put<User>('/user/' + id, {name, email});
    this.request(request, saved => {
      this.users.update(users => id === undefined
        ? [...users, saved]
        : users.map(user => user.id === id ? saved : user));
      this.draft = undefined;
    });
  }

  remove(user: User) {
    if (!confirm('确认删除用户“' + user.name + '”吗？')) return;
    this.request(this.http.delete<void>('/user/' + user.id), () => {
      this.users.update(users => users.filter(item => item.id !== user.id));
    });
  }

  private request<T>(source: Observable<T>, success: (value: T) => void) {
    this.busy.set(true);
    this.error.set('');
    source.pipe(finalize(() => this.busy.set(false))).subscribe({
      next: success,
      error: (err: HttpErrorResponse) => this.error.set(
        err.status === 409 ? '该邮箱已被使用，请更换邮箱。' : '操作失败，请重试。')
    });
  }
}
