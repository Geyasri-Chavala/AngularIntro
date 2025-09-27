
//Treat this class as a component // set of feature
import { Component } from "@angular/core";

@Component(
{
    selector:'Comp-A', 
    templateUrl:'./compA.component.html',
    styleUrls:['./compA.component.css']
}
)
export class CompAComponent{

    // string interpolation
    subjectName:string = "Angular Basics"
    title:string      = " My first Angular Topic"

    getMyName():string{
        return "Geya";
    }
    getMyfullName():string{
        return "Geya Sri Chavala from India"
    }
}

