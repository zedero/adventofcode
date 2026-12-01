import { Component, inject, signal } from '@angular/core';
import { Api } from '../../../services/api';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';

@Component({
  selector: 'app-two',
  imports: [],
  template: `
    <b>Day 2 - Part 1</b>
    <div>{{ day1Part1Solution() }}</div>
    <br />
    <b>Day 2 - Part 2</b>
    <div>{{ day1Part2Solution() }}</div>
    <br />
    <b>Render Time</b>
    <div>Part 1: {{ renderTimePart1() }}ms</div>
    <div>Part 2: {{ renderTimePart2() }}ms</div>`,
  styleUrl: './two.scss',
})
export class Two {
  private apiService = inject(Api);

  day1Part1Solution = signal<number | null>(null);
  day1Part2Solution = signal<number | null>(null);
  renderTimePart1 = signal<number | null>(null);
  renderTimePart2 = signal<number | null>(null);

  constructor() {
    this.apiService
      .getInput(2)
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
      });
  }
  part1(data: number[]) {
    const numberPresentMap = this.processData(data);
    this.day1Part1Solution.set(null);
  }

  part2(data: number[]) {
    this.day1Part2Solution.set(null);
  }

  processData(data: number[]) {
    return 1;
  }
}
