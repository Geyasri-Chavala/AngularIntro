import { Component } from '@angular/core';

@Component({
  selector: 'app-comp-b',
  templateUrl: './comp-b.component.html',
  styleUrls: ['./comp-b.component.css']
})
export class CompBComponent {
  userName: string = 'Geya';

  MyName:string="geya";
  MyAge:number=23;
  MyGender:string="Female";
  MyDetails(){
    return;
  }

  evtngModelChange($event:string){
     console.log($event);
    
}

RoleId = 1; // gives---------> ["I am working on Angular"]
}
