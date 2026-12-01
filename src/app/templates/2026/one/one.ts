import { Component, inject, signal } from '@angular/core';
import { Api } from '../../../services/api';
import { map } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-one',
  imports: [],
  template: `
    <b>Day 1 - Part 1</b>
    <div>{{ day1Part1Solution() }}</div>
    <br />
    <b>Day 1 - Part 2</b>
    <div>{{ day1Part2Solution() }}</div>
    <br />
    <b>Render Time</b>
    <div>Part 1: {{ renderTimePart1() }}ms</div>
    <div>Part 2: {{ renderTimePart2() }}ms</div>
  `,
  styleUrl: './one.scss',
})
export class One {
  private apiService = inject(Api);

  day1Part1Solution = signal<number | null>(null);
  day1Part2Solution = signal<number | null>(null);
  renderTimePart1 = signal<number | null>(null);
  renderTimePart2 = signal<number | null>(null);

  constructor() {
    this.apiService
      .getInput(1)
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
    const numberPresentMap = this.processData(data);
    const resultSorted = [...numberPresentMap.entries()].sort((a, b) => b[1] - a[1]);
    this.day1Part1Solution.set(resultSorted[0][0] * resultSorted[1][0] * resultSorted[2][0]);
  }

  part2(data: number[]) {
    const numberPresentMap = this.processData(data);
    const resultSortedRev = [...numberPresentMap.entries()].sort((a, b) => a[1] - b[1]);
    this.day1Part2Solution.set(
      resultSortedRev[0][0] * resultSortedRev[1][0] * resultSortedRev[2][0],
    );
  }

  processData(data: number[]) {
    const numberPresentMap = new Map<number, number>();
    data.forEach((num) => {
      const value = numberPresentMap.get(num) ?? 0;
      numberPresentMap.set(num, value + 1);
    });
    return numberPresentMap;
  }
}
