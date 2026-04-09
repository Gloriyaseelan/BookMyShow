import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {MatDialog} from '@angular/material/dialog'
import {MatIcon} from '@angular/material/icon'
import { CommonService } from './services/common.service';
import { LocationComponent } from './pages/location/location.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,CommonModule,MatIcon],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'book';
  currentLocation = 'Kovilpatti'
  openSideNav = false

  closeNav: boolean = false



  constructor(private dialog: MatDialog, private service: CommonService) {

  }

  ngOnInit() {
    this.service.closeTopNav.subscribe(data => {
      this.closeNav = data
    })
  }

  setLocation() {
    const dialogRef = this.dialog.open(LocationComponent, {
      disableClose: true,
      maxWidth: '80rem'
    })
    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.currentLocation = result
      }
    })
  }

  sideNav() {

  }

  // displayTable() {
  //   Object.entries(this.data).map((a: any, b: any): any => {
  //     let newData: any = a[b]
  //     console.log(newData.members);

  //     return this.data[newData].members.map((item: any) => {
  //       console.log(this.data[newData],item);

  //     })

  //   })
  // }

}
