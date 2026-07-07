import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AppComponent } from './app.component';
import { UnauthComponent } from './unauth/unauth.component';
import { TodoComponent } from './todo/todo.component';
import { AuthGuard } from './guards/auth.guard';

const routes: Routes = [
  { path: '', redirectTo: '/todos', pathMatch: 'full' },
  { path:'todos', component: TodoComponent, canActivate:[AuthGuard]},
  {path:'unauthorised-user', component: UnauthComponent}

];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
