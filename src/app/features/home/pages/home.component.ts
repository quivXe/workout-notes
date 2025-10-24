import { Component } from "@angular/core";
import { WeekSliderComponent } from "../components/week-slider/week-slider.component";

@Component({
    selector: 'app-home',
    templateUrl: './home.component.html',
    styleUrl: './home.component.css',
    imports: [WeekSliderComponent]
})
export class HomeComponent {}