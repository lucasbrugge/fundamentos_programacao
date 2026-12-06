class MatrizAleatoria {
  private readonly L: number;
  private readonly C: number;
  private m: number[][] = [];

  public constructor(l: number, c: number) {
    this.L = l;
    this.C = c;

    for (let i = 0; i < this.L; i++) {
      this.m[i] = [];
      for (let j = 0; j < this.C; j++)
        this.m[i][j] = Math.ceil(Math.random() * 100);
    }
  }

  public toString(): string {
    let aux: string = "";

    for (let i = 0; i < this.L; i++) {
      for (let j = 0; j < this.C; j++) {
        aux += `${this.m[i][j]}\t`;
      }
      aux += `\n`;
    }

    return aux;
  }
}

let matriz = new MatrizAleatoria(5, 5);

console.log(matriz.toString());
