import { Routes } from '@angular/router';
import { TraineeComponent } from './trainee/trainee';
import { ManagerDashboardComponent } from './manager-dashboard/manager-dashboard';
import { LoginComponent } from './auth/login/login';
import { RegisterComponent } from './auth/register/register';

export const routes: Routes = [
   { path: '', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { path: 'trainee', component: TraineeComponent },
  { path: 'dashboard', component: ManagerDashboardComponent }
];
