import { CommonModule } from '@angular/common';
import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import {MatSnackBar, MatSnackBarModule} from '@angular/material/snack-bar'
import {MatIcon} from '@angular/material/icon'
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-location',
  imports: [CommonModule, MatSnackBarModule,FormsModule,MatIcon],
  templateUrl: './location.component.html',
  styleUrl: './location.component.scss',

})
export class LocationComponent {
 locations = [
    { src: '/images/location/img-1.png', alt: 'Mumbai', title: 'Mumbai' },
    { src: '/images/location/img-2.png', alt: 'Bangalore', title: 'Bangalore' },
    { src: '/images/location/img-3.png', alt: 'Chennai', title: 'Chennai' },
    { src: '/images/location/img-4.png', alt: 'Delhi', title: 'Delhi' },
    { src: '/images/location/img-5.png', alt: 'Hydrabad', title: 'Hydrabad' },
    { src: '/images/location/img-6.png', alt: 'Kochin', title: 'Kochin' },
    { src: '/images/location/img-7.png', alt: 'Kolkata', title: 'Kolkata' }
  ]
  viewAll: boolean = true
  searchItem = ''
  allLocations = [...this.locations]
  show = false
  stars = [false, false, false, false, false, false, false, false, false, false];

  constructor(private dialogRef: MatDialogRef<LocationComponent>, @Inject(MAT_DIALOG_DATA) public data: any, private snackBar: MatSnackBar) { }
  // private _snackBar = inject(MatSnackBar);
  ngOnInit(): void {
    // this.getLocation()
    if (this.data) {
      this.show = true
      for (let i = 0; i < this.data; i++) {
        this.stars[i] = true
      }

    } else {
      this.show = false
    }

  }
  getLocation(redirectObj = {}) {
    let currentUserlocation = {}
    // console.log("1", navigator.geolocation);
    if (navigator.geolocation) {
      // console.log("2", navigator.geolocation, currentUserlocation);
      navigator.geolocation.getCurrentPosition((position) => {
        // console.log("3", position);
        currentUserlocation = { lat: position.coords.latitude, lon: position.coords.longitude }
        // console.log("4", currentUserlocation);
      }, (err) => console.log("5", err));
    }
    // console.log("currentUserlocation", currentUserlocation);
  }

  viewAllCountries() {
    this.viewAll = false
  }
  hideAllCities() {
    this.viewAll = true
  }
  filterLocation(event: any) {

    if (event.target.value == '') {
      this.locations = this.allLocations
    } else {
      this.locations = this.allLocations.filter((item) => item.title.toLowerCase().includes(event.target.value.toLowerCase()))
    }

  }
  setLocation(data: any) {
    this.dialogRef.close(data)
  }

  selectStar(index: any) {
    if (!this.stars[index]) {
      for (let i = 0; i <= index; i++) {
        this.stars[i] = true
      }
    }
    else {
      for (let i = 9; i > index; i--) {
        this.stars[i] = false
      }
    }

    setTimeout(() => {
      this.dialogRef.close(index + 1)
    }, 200);
  }
}
