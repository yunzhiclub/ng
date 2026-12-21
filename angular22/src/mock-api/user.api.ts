import {HttpErrorResponse, HttpResponse} from '@angular/common/http';
import {ApiInjector, MockApiInterface, RequestOptions} from '@yunzhi/ng-mock-api';
import {throwError} from 'rxjs';
import type {User} from '../app/user/user';

export class UserApi implements MockApiInterface {
  private users: User[] = [
    {id: 1, name: '张三', email: 'zhangsan@example.com'},
    {id: 2, name: '李四', email: 'lisi@example.com'},
    {id: 3, name: '王五', email: 'wangwu@example.com'}
  ];
  private nextId = 4;

  getInjectors(): ApiInjector[] {
    return [
      new ApiInjector({method: 'GET', url: 'user/getCurrentUsername', result: 'mock user'}),
      new ApiInjector({method: 'GET', url: 'user/login', result: () => this.error(401)}),
      new ApiInjector({
        method: 'GET', url: 'user',
        result: () => new HttpResponse({body: this.users.map(user => ({...user}))})
      }),
      new ApiInjector({
        method: 'POST', url: 'user',
        result: (_: unknown, options: RequestOptions) => this.save(options.body)
      }),
      new ApiInjector({
        method: 'PUT', url: 'user/:id',
        result: ({id}: {id: string}, options: RequestOptions) => this.save(options.body, Number(id))
      }),
      new ApiInjector({
        method: 'DELETE', url: 'user/:id',
        result: ({id}: {id: string}) => {
          const index = this.users.findIndex(user => user.id === Number(id));
          if (index < 0) return this.error(404);
          this.users.splice(index, 1);
          return new HttpResponse<void>({status: 204});
        }
      })
    ];
  }

  private save(body: Partial<User> | null, id?: number) {
    const name = body?.name?.trim();
    const email = body?.email?.trim();
    if (!name || !email) return this.error(400);
    const index = this.users.findIndex(user => user.id === id);
    if (id !== undefined && index < 0) return this.error(404);
    if (this.users.some(user => user.id !== id && user.email.toLowerCase() === email.toLowerCase())) {
      return this.error(409);
    }
    const user = {id: id ?? this.nextId++, name, email};
    if (index < 0) this.users.push(user);
    else this.users[index] = user;
    return new HttpResponse({status: index < 0 ? 201 : 200, body: {...user}});
  }

  private error(status: number) {
    return throwError(() => new HttpErrorResponse({status}));
  }
}
