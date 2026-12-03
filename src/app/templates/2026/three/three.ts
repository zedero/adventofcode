import { Component, inject, signal } from '@angular/core';
import { Api } from '../../../services/api';
import { map } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

type Vertex = { rowIndex: number; cellIndex: number };
type Edge = { from: Vertex; to: Vertex };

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
            .map((str) => str.split('')),
        ),
      )
      .subscribe((data) => {
        const start = performance.now();
        this.part1(data);
        const end = performance.now();
        this.renderTimePart1.set(end - start);
        this.apiService.loaderVisible.set(false);
      });
  }
  part1(data: string[][]) {
    let squareCounter = 0;
    const vertexes = this.findVertexes(data);
    const edges = this.findEdges(data, vertexes);
    const squares = this.findSquares(data, edges);
    this.solutionPart1.set(squares);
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
      for (let i = cellIndex + 1; i < data[rowIndex].length; i++) {
        if (data[rowIndex][i] === '#') {
          edges.push({ from: { rowIndex, cellIndex }, to: { rowIndex, cellIndex: i } });
        }
      }
    });
    return edges;
  }

  findSquares(data: string[][], edges: Edge[]) {
    let squaresCounted = 0;
    edges.forEach(({ from, to }) => {
      const colDiff = to.cellIndex - from.cellIndex;
      const pos = from.rowIndex + colDiff;
      if (pos >= data.length) {
        return;
      }
      if (data[pos][from.cellIndex] === '#' && data[pos][to.cellIndex] === '#') {
        squaresCounted++;
      }

      // console.log('Row diff:', rowDiff, 'Col diff:', colDiff);
      // for (let i = from.rowIndex + 1; i < data.length; i++) {
      //   if (data[i][from.cellIndex] === '#' && data[i][to.cellIndex] === '#') {
      //     console.log('Square found at:', from.rowIndex, from.cellIndex, 'to:', i, to.cellIndex);
      //     this.counter++;
      //   }
      // }
    });
    return squaresCounted;
  }

  part2(data: string[][]) {
    this.solutionPart2.set(null);
  }

  processData(data: number[]) {
    return null;
  }
}
