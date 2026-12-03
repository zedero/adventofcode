import { Component, inject, signal } from '@angular/core';
import { Api } from '../../../services/api';
import { map } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

type Vertex = { rowIndex: number, cellIndex: number };
type Edge = { from: Vertex, to: Vertex };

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
  counter = 0;

  constructor() {
    this.apiService
      .getInput(3)
      .pipe(
        takeUntilDestroyed(),
        map((text) =>
          `#.#.#
.....
#.#.#
.....
#.#.#`

            .split('\n')
            .filter((line) => line.trim() !== '')
            .map((str) => str.split('')),
        ),
      )
      .subscribe((data) => {
        const start = performance.now();
        this.part1(data);
        const end = performance.now();
        this.renderTimePart1.set(end - start);
        //
        // const start2 = performance.now();
        // this.part2(data);
        // const end2 = performance.now();
        // this.renderTimePart2.set(end2 - start2);
        // this.apiService.loaderVisible.set(false);
      });
  }
  part1(data: string[][]) {
    console.log(data)
    let squareCounter = 0;
    const vertexes = this.findVertexes(data);
    const edges = this.findEdges(data, vertexes);
    const squares = this.findSquares(data, edges);
    console.log(this.counter);
    this.solutionPart1.set(squareCounter);
  }

  findVertexes(data: string[][]) {
    const vertexes: Vertex[] = [];
    data.forEach((row, rowIndex) => {
      row.forEach((cell, cellIndex) => {
        if (cell !== '#') {
          return;
        }
        vertexes.push({ rowIndex, cellIndex });
      });
    });
    return vertexes;
  }

  findEdges(data: string[][], vertexes: Vertex[]) {
    const edges: Edge[] = [];
    vertexes.forEach(({ rowIndex, cellIndex }) => {
      for (let i = cellIndex+1; i < data[rowIndex].length; i++) {
        if (data[rowIndex][i] === '#') {
          edges.push({ from: { rowIndex, cellIndex }, to: { rowIndex, cellIndex: i } });
          console.log('Edge found at. From:',rowIndex, cellIndex,'to:', rowIndex, i);
        }
      }
    });
    return edges;
  }

  findSquares(data: string[][], edges: Edge[]) {
    edges.forEach(({ from, to }) => {
      const colDiff = to.cellIndex - from.cellIndex;
      const pos = from.rowIndex + colDiff;
      if (data[pos][from.cellIndex] === '#' && data[pos][to.cellIndex] === '#') {
        this.counter++;
      }

      // console.log('Row diff:', rowDiff, 'Col diff:', colDiff);
      // for (let i = from.rowIndex + 1; i < data.length; i++) {
      //   if (data[i][from.cellIndex] === '#' && data[i][to.cellIndex] === '#') {
      //     console.log('Square found at:', from.rowIndex, from.cellIndex, 'to:', i, to.cellIndex);
      //     this.counter++;
      //   }
      // }
    })
  }

  part2(data: string[][]) {
    this.solutionPart2.set(null);
  }

  processData(data: number[]) {
    return null;
  }
}
