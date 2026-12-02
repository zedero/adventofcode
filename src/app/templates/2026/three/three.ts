import { Component, inject, signal } from '@angular/core';
import { Api } from '../../../services/api';
import { map } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-three',
  imports: [],
  template: `
    <b>Day 3 - Part 1</b>
    <div>{{ solutionPart1() }}</div>
    <br />
    <b>Day 3 - Part 2</b>
    <div>{{ solutionPart2() }}</div>
    <br />
    <b>Render Time</b>
    <div>Part 1: {{ renderTimePart1() }}ms</div>
    <div>Part 2: {{ renderTimePart2() }}ms</div>
  `,
  styleUrl: './three.scss',
})
export class Three {
  private apiService = inject(Api);

  solutionPart1 = signal<number | null>(null);
  solutionPart2 = signal<number | null>(null);
  renderTimePart1 = signal<number | null>(null);
  renderTimePart2 = signal<number | null>(null);

  constructor() {
    this.apiService
      .getInput(3)
      .pipe(
        takeUntilDestroyed(),
        map((text) =>
          text
            .split('\n')
            .filter((line) => line.trim() !== '')
            .map(Number),
        ),
      )
      .subscribe((data) => {
        const start = performance.now();
        this.part1(data);
        const end = performance.now();
        this.renderTimePart1.set(end - start);

        const start2 = performance.now();
        this.part2(data);
        const end2 = performance.now();
        this.renderTimePart2.set(end2 - start2);
        this.apiService.loaderVisible.set(false);
      });
  }
  part1(data: number[]) {
    this.solutionPart1.set(null);
  }

  part2(data: number[]) {
    this.solutionPart2.set(null);
  }

  processData(data: number[]) {
    return null;
  }
}
