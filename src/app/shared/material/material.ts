import { NgModule } from '@angular/core';
import{MatButtonModule}  from '@angular/material/button';
import{MatIconModule}  from '@angular/material/Icon';
import{MatSnackBarModule}  from '@angular/material/snack-bar';
import{MatCardModule}  from '@angular/material/card';
import{MatDialogModule}  from '@angular/material/dialog';

 let matArr =[
MatButtonModule,
MatIconModule,
MatSnackBarModule,
MatCardModule,
MatDialogModule
]

@NgModule({
    imports: [...matArr],
   exports: [...matArr]
})
export class MaterialModule{}