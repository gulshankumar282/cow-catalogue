import { Routes } from '@angular/router';
import { CowList } from './cow-list/cow-list';

export const routes: Routes = [
    {
        path: '',
        redirectTo: 'home',
        pathMatch: 'full'
    },
    {
        path: 'home',
        component: CowList
    }
];
