import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { TodoFormComponent } from './shared/components/todo-form/todo-form.component';
import { TodoDashboardComponent } from './shared/components/todo-dashboard/todo-dashboard.component';
import { TodoListComponent } from './shared/components/todo-list/todo-list.component';
import { GetConfiremComponent } from './shared/components/get-confirem/get-confirem.component';
import{MatButtonModule}  from '@angular/material/button';
// import{MatIconModule}  from '@angular/material/Icon';
import{MatSnackBarModule}  from '@angular/material/snack-bar';
import{MatCardModule}  from '@angular/material/card';
import{MatDialogModule}  from '@angular/material/dialog';
@NgModule({
  declarations: [
    AppComponent,
    TodoFormComponent,
    TodoDashboardComponent,
    TodoListComponent,
    GetConfiremComponent
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    MatButtonModule,
    // MatIconModule,
    MatSnackBarModule,
    MatCardModule,
    MatDialogModule

  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
