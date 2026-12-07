class MatrizAleatoria {
  private readonly L: number;
  private readonly C: number;
  private m: number[][];

  public constructor(l: number, c: number) {
    this.L = l;
    this.C = c;
    this.m = [];

    for (let i = 0; i < this.L; i++) {
      this.m[i] = [];

      for (let j = 0; j < this.C; j++)
        this.m[i][j] = Math.floor(Math.random() * 100);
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

  public somaLinhaColuna(): void {
    for (let i = 0; i < this.L; i++)
      for (let j = 0; j < this.C; j++) this.m[i][j] = i + j;
  }

  public multiplicaPor(n: number): void {
    for (let i = 0; i < this.L; i++)
      for (let j = 0; j < this.C; j++) this.m[i][j] *= n;
  }

  public somaCom(n: number[][]): number[][] {
    let aux: number[][] = [];

    if (n.length !== this.m.length) return aux;

    for (let i = 0; i < this.L; i++) {
      if (n[i].length !== this.C) return aux;
    }

    for (let i = 0; i < this.L; i++) {
      aux[i] = [];
      for (let j = 0; j < this.C; j++) aux[i][j] = this.m[i][j] + n[i][j];
    }

    return aux;
  }

  public binaria(): number[][] {
    let aux: number[][] = [];

    for (let i = 0; i < this.L; i++) {
      aux[i] = [];
      for (let j = 0; j < this.C; j++) aux[i][j] = this.m[i][j] % 2;
    }

    return aux;
  }

  public isQuadrada(): boolean {
    return this.L === this.C;
  }

  public diagonalPrincipal(): number[] {
    let aux: number[] = [];

    if (!this.isQuadrada()) return aux;

    for (let i = 0; i < this.L; i++) aux[i] = this.m[i][i];

    return aux;
  }

  public diagonalSecundaria(): number[] {
    let aux: number[] = [];

    if (!this.isQuadrada()) return aux;

    for (let i = 0; i < this.L; i++) aux[i] = this.m[i][this.L - i - 1];

    return aux;
  }

  public trianguloSuperiorPrincipal(): string {
    let resultado: string = "";

    if (!this.isQuadrada()) return "Não é uma matriz quadrada\n";

    for (let i = 0; i < this.L; i++) {
      for (let j = 0; j < this.C; j++) {
        resultado += j > i ? `${this.m[i][j]}` : "..";
        resultado += "\t";
      }

      resultado += "\n";
    }

    return resultado;
  }

  public trianguloInferiorPrincipal(): string {
    let resultado: string = "";

    if (!this.isQuadrada()) return "Não é uma matriz quadrada\n";

    for (let i = 0; i < this.L; i++) {
      for (let j = 0; j < this.C; j++) {
        resultado += j < i ? `${this.m[i][j]}` : "..";
        resultado += "\t";
      }

      resultado += "\n";
    }

    return resultado;
  }

  public trianguloSuperiorSecundaria(): string {
    let resultado: string = "";

    if (!this.isQuadrada()) return "Não é uma matriz quadrada\n";

    for (let i = 0; i < this.L; i++) {
      for (let j = 0; j < this.C; j++) {
        resultado += j < this.L - i - 1 ? `${this.m[i][j]}` : "..";
        resultado += "\t";
      }

      resultado += "\n";
    }

    return resultado;
  }

  public trianguloInferiorSecundaria(): string {
    let resultado: string = "";

    if (!this.isQuadrada()) return "Não é uma matriz quadrada\n";

    for (let i = 0; i < this.L; i++) {
      for (let j = 0; j < this.C; j++) {
        resultado += j > this.L - i - 1 ? `${this.m[i][j]}` : "..";
        resultado += "\t";
      }

      resultado += "\n";
    }

    return resultado;
  }

  public transposta(): number[][] {
    let aux: number[][] = [];

    for (let i = 0; i < this.C; i++) {
      aux[i] = [];

      for (let j = 0; j < this.L; j++) {
        aux[i][j] = this.m[j][i];
      }
    }

    return aux;
  }

  public multiplicaPorMatriz(n: number[][]): number[][] {
    if (n.length !== this.C || n.length === 0 || n[0].length === 0) {
      return [];
    }

    const colunas: number = n[0].length;

    for (let i = 0; i < n.length; i++) {
      if (n[i].length !== colunas) return [];
    }

    let aux: number[][] = [];

    for (let i = 0; i < this.L; i++) {
      aux[i] = [];

      for (let j = 0; j < colunas; j++) {
        aux[i][j] = 0;

        for (let k = 0; k < this.C; k++) {
          aux[i][j] += this.m[i][k] * n[k][j];
        }
      }
    }

    return aux;
  }
}

let matriz = new MatrizAleatoria(5, 5);

console.log("\n toString \n");
console.log(matriz.toString());

console.log("\n somaLinhaColuna \n");
matriz.somaLinhaColuna();
console.log(matriz.toString());

console.log("\n multiplicaPor \n");
matriz.multiplicaPor(2);
console.log(matriz.toString());

let matrizTeste: number[][] = [
  [2, 2, 2, 2, 2],
  [2, 2, 2, 2, 2],
  [2, 2, 2, 2, 2],
  [2, 2, 2, 2, 2],
  [2, 2, 2, 2, 2],
];

console.log("\n somaCom \n");
console.log(matriz.somaCom(matrizTeste));

console.log("\n binaria \n");
console.log(matriz.binaria());

console.log("\n diagonalPrincipal \n");
console.log(matriz.diagonalPrincipal());

console.log("\n diagonalSecundaria \n");
console.log(matriz.diagonalSecundaria());

console.log("\n trianguloSuperiorPrincipal \n");
console.log(matriz.trianguloSuperiorPrincipal());

console.log("\n trianguloInferiorPrincipal \n");
console.log(matriz.trianguloInferiorPrincipal());

console.log("\n trianguloSuperiorSecundaria \n");
console.log(matriz.trianguloSuperiorSecundaria());

console.log("\n trianguloInferiorSecundaria \n");
console.log(matriz.trianguloInferiorSecundaria());

console.log("\n transposta \n");
console.log(matriz.transposta());

console.log("\n multiplicaPorMatriz \n");
console.log(matriz.multiplicaPorMatriz(matrizTeste));
