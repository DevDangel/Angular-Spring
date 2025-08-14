import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TaskListComponent } from './components/task-list/task-list.component';



@Component({
  selector: 'app-root',
  imports: [RouterOutlet,TaskListComponent],
  templateUrl: './app.html',
  styleUrls: ['./app.scss']
})
export class App {
  protected title = 'crud-cli-javac-frontend';
}
