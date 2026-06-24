import { Routes } from '@angular/router';
import { LoginComponent } from './pages/login/login';
import { RegisterComponent } from './pages/register/register';
import { ServicesComponent } from './pages/services/services';
import { authGuard } from './core/guards/auth-guard';

export const routes: Routes = [
    { path: '', component: LoginComponent },
    { path: 'register', component: RegisterComponent },
    {
        path: 'services',
        component: ServicesComponent,
        canActivate: [authGuard]
    }
];