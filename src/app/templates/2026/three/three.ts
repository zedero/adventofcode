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
          //           `#######
          // #######
          // #######
          // #######
          // #######
          // #######
          // #######`
          text
            .split('\n')
            .filter((line) => line.trim() !== '')
            .map((str) => str.split('')),
        ),
      )
      .subscribe((data) => {
        console.log(data);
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
  part1(data: string[][]) {
    const vertexes = this.findVertexes(data);
    const edges = this.findStraightEdges(vertexes);
    const squares = this.findSquares(data, edges);
    this.solutionPart1.set(squares);
  }

  part2(data: string[][]) {
    const vertexes = this.findVertexes(data);
    const edges = this.findAllEdges(vertexes);
    const squares = this.findSquares(data, edges);
    this.solutionPart2.set(squares);
  }

  findVertexes(data: string[][]) {
    const vertexes: Vertex[] = [];
    data.forEach((row, rowIndex) => {
      row.forEach((cell, cellIndex) => {
        if (cell === '#') {
          vertexes.push({ rowIndex, cellIndex });
        }
      });
    });
    return vertexes;
  }

  findStraightEdges(vertexes: Vertex[]) {
    const edges: Edge[] = [];
    vertexes.forEach(({ rowIndex, cellIndex }, index) => {
      for (let i = index + 1; i < vertexes.length; i++) {
        if (rowIndex === vertexes[i].rowIndex) {
          edges.push({
            from: { rowIndex, cellIndex },
            to: { rowIndex, cellIndex: vertexes[i].cellIndex },
          });
        }
      }
    });
    console.log(edges);
    return edges;
  }

  findAllEdges(vertexes: Vertex[]) {
    const edges: Edge[] = [];
    vertexes.forEach(({ rowIndex, cellIndex }, index) => {
      for (let i = index + 1; i < vertexes.length; i++) {
        edges.push({
          from: { rowIndex, cellIndex },
          to: { rowIndex: vertexes[i].rowIndex, cellIndex: vertexes[i].cellIndex },
        });
      }
    });
    return edges;
  }

  findSquaresOld(data: string[][], edges: Edge[]) {
    const squareSet = new Set<string>();
    edges.forEach(({ from, to }) => {
      const colDiff = to.cellIndex - from.cellIndex;
      const pos = from.rowIndex + colDiff;
      if (pos >= data.length || pos < 0) {
        return;
      }
      if (data[pos][from.cellIndex] === '#' && data[pos][to.cellIndex] === '#') {
        squareSet.add(`${from.rowIndex},${from.cellIndex},${to.cellIndex}`);
      }
    });
    return squareSet.size;
  }

  findSquares(data: string[][], edges: Edge[]) {
    const squareSet = new Set<string>();
    edges.forEach(({ from, to }) => {
      const colDiff = to.cellIndex - from.cellIndex;
      const rowDiff = to.rowIndex - from.rowIndex;
      for (const sign of [1, -1]) {
        const dr = -colDiff * sign;
        const dc = rowDiff * sign;
        const r1 = from.rowIndex + dr;
        const c1 = from.cellIndex + dc;
        const r2 = to.rowIndex + dr;
        const c2 = to.cellIndex + dc;

        if (data[r1]?.[c1] === '#' && data[r2]?.[c2] === '#') {
          const key = [
            [from.rowIndex, from.cellIndex],
            [to.rowIndex, to.cellIndex],
            [r1, c1],
            [r2, c2],
          ]
            .map((p) => p.join(','))
            .sort()
            .join('|');
          squareSet.add(key);
        }
      }
    });
    return squareSet.size;
  }
}
