import { inject, Injectable, signal } from '@angular/core';
import { Observable, throwError } from 'rxjs';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { catchError } from 'rxjs/operators';

@Injectable({
  providedIn: 'root',
})
export class Api {
  private httpClient = inject(HttpClient);
  public loaderVisible = signal(false);

  getInput(day: number, part = 1): Observable<string> {
    this.loaderVisible.set(true);
    return this.httpClient
      .get(`/aoc-api/2026/day/${day}/input`, { responseType: 'text' })
      .pipe(catchError(this.handleError));
  }

  handleError = (error: HttpErrorResponse) => {
    this.loaderVisible.set(false);
    return throwError(() => new Error('Error fetching input: ' + error.message));
  }
}
