import { Component, inject, signal } from '@angular/core';
import { Api } from '../../../services/api';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-two',
  imports: [],
  template: `
    <b>Day 2 - Part 1</b>
    <div>{{ solutionPart1() }}</div>
    <br />
    <b>Day 2 - Part 2</b>
    <div>{{ solutionPart2() }}</div>
    <br />
    <b>Render Time</b>
    <div>Part 1: {{ renderTimePart1() }}ms</div>
    <div>Part 2: {{ renderTimePart2() }}ms</div>`,
  styleUrl: './two.scss',
})
export class Two {
  private apiService = inject(Api);

  solutionPart1 = signal<number | null>(null);
  solutionPart2 = signal<number | null>(null);
  renderTimePart1 = signal<number | null>(null);
  renderTimePart2 = signal<number | null>(null);

  constructor() {
    this.apiService
      .getInput(2)
      .pipe(
        takeUntilDestroyed(),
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
  part1(data: string) {
    this.solutionPart1.set(this.processData(data));
  }

  part2(data: string) {
    const sortOrder = ['r', 'v', 'b', 'g', 'y', 'o'];
    const sortedData = data.split('').sort((a, b) => sortOrder.indexOf(a) - sortOrder.indexOf(b)).join('');
    this.solutionPart2.set(this.processData(sortedData));
  }

  processData(data: string) {
    let wayspoints = this.generateWaypointString(data.length).slice(1);
    const initialSize = wayspoints.length;
    data.split('').forEach(function (char) {
      const pos = wayspoints.indexOf(char);
      wayspoints = wayspoints.slice(pos + 1);
    });
    return initialSize - wayspoints.length;
  }

  generateWaypointString(size: number): string {
    const waypointPart = 'roygbv';
    return waypointPart.repeat(size);
  }
}
