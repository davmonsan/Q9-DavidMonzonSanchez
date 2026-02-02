import { Routes } from '@angular/router';

import { Ejercicio41 } from './ejercicio41/ejercicio41';
import { Ejercicio42 } from './ejercicio42/ejercicio42';
import { Ejercicio43 } from './ejercicio43/ejercicio43';
import { Ejercicio44 } from './ejercicio44/ejercicio44';
import { Ejercicio45 } from './ejercicio45/ejercicio45';
import { Ejercicio46 } from './ejercicio46/ejercicio46';
import { Ejercicio47Padre } from './ejercicio47-padre/ejercicio47-padre';

export const routes: Routes = [
  { path: '', redirectTo: 'ejercicio41', pathMatch: 'full' },

  { path: 'ejercicio41', component: Ejercicio41 },
  { path: 'ejercicio42', component: Ejercicio42 },
  { path: 'ejercicio43', component: Ejercicio43 },
  { path: 'ejercicio44', component: Ejercicio44 },
  { path: 'ejercicio45', component: Ejercicio45 },
  { path: 'ejercicio46', component: Ejercicio46 },
  { path: 'ejercicio47', component: Ejercicio47Padre },
];
