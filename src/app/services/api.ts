import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class Api {
  private httpClient = inject(HttpClient);

  getInput(day: number, part = 1): Observable<string> {
    return this.httpClient.get(`/aoc-api/2026/day/${day}/input`, { responseType: 'text' });
  }
}
