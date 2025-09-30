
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
     MyRoutine: number = 0;
 

//------NgClass------//
colorType ="blue";

studentMarks ="Good";

//------ngIf---------//
RoleID = 12;

MyName ="Geya";

//--------Localref---------//
evtClickMe(element:any){
    console.log(element);

    //------------ngFor----------//
    //names-----//



    //----ngSwitch--------------//

    this.MyRoutine = 1;



}
}