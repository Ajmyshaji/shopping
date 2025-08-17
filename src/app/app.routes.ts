import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Products } from './products/products';
import { Contacts } from './contacts/contacts';
import { SinglePage } from './single-page/single-page';

export const routes: Routes = [
    {
        path:'',
        component:Home
    },
    {
       path:'products',
       component:Products
    },
    {
        path:'contacts',
        component:Contacts
    },
    {
    path:'products/:id',
    component:SinglePage
    }
];