import { Component, ContentChild, ElementRef, TemplateRef, ViewChild, ViewContainerRef } from '@angular/core';

@Component({
  selector: 'app-comp-c',
  templateUrl: './comp-c.component.html',
  styleUrls: ['./comp-c.component.css']
})
export class CompCComponent {


 // ---------viewchild----------

 name : string ="Geya"; // Here type is string

 @ViewChild('paragraph') p1 : ElementRef; // here type is ElementRef
                                        // kind of type is object
                                        // members are - nativeElement

      
 @ViewChild('spanName') s1 : ElementRef; 
 //ng template
 //@ViewChild('testTemplate') template1 : TemplateRef<any>;  
 
 // content child 
 @ContentChild('jobTitle') jobTitle : ElementRef;  


  
 




 btnClick(){

  console.log(this.p1.nativeElement.innerText);// it will give paragraph
  console.log(this.s1.nativeElement.innerText); // it will give span
 // console.log(this.firstName.nativeElement.value);// it will give span

  //content child
    console.log(this.jobTitle.nativeElement.value);


    //Dynamic template ,ng template
 
    //@ViewChild('testTemplate') template1 : TemplateRef<any>;  
    //btnClickme(){
      //console.log(this.template1);
    }
  // ng-container

  @ViewChild('containerRef' , {read:ViewContainerRef}) containerRef : ViewContainerRef;
  @ViewChild('containerRef')                                           v1 : ViewContainerRef;

  btnClickme(){

    console.log(this.containerRef);

    //this.containerRef.
     //insert(this.template1.createEmbeddedView({"Firstname":"GeyaSri" , "lastname" : "Chavala" , "location" : "MTM"}));
  }

   
  

 










}
