import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
   

   //String interpolation

   subjectName:string = "Angular Basics";
   title:string      = "My first Angular topic"

   getMyName():string{
        return "Geya";
   }
   getMyDetails():string{
    return "Geya Sri Chavala from INDIA";
   }

   
   //Propery Data binding

   customerRole = "Geya";
   inputtype = "Admin";


   evtClick(){
      console.log("Button Fired!!!!");
  }


  evt2Clikc(){
    console.log("Hello World!!!!");
  }


  evtMouseOver(){
    console.log("Your cursor move to the paragraph  !!!!");
  }
  
  }

  