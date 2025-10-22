import { Routes } from '@angular/router';
import { ExerciseListComponent } from '@features/exercises/pages/exercise-list/exercise-list.component';

export const routes: Routes = [
    { path: 'exercises', component: ExerciseListComponent },
    { path: '', redirectTo: 'exercises', pathMatch: 'full' },
];
