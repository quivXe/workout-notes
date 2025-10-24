import { Routes } from '@angular/router';
import { ExerciseListComponent } from '@features/exercises/pages/exercise-list/exercise-list.component';
import { HomeComponent } from '@features/home/pages/home.component';

export const routes: Routes = [
    { path: 'exercises', component: ExerciseListComponent },
    { path: '', component: HomeComponent }
];
