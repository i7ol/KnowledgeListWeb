import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
})
export class AppComponent {
  title = 'WEB';
  searchKeyword: string = '';

  onHeaderSearch(keyword: string) {
    this.searchKeyword = keyword;
  }
}
