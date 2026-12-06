class MatrizDeInteiros {
  private readonly TAM: number = 15;
  private m: number[];

  public constructor() {
    this.m = [];

    for (let i = 0; i < this.TAM; i++) {
      this.m[i] = Math.ceil(Math.random() * 5);
    }
  }

  public toString(): string {
    return this.m.toString();
  }

  public isPresente(n: number): boolean {
    for (let i = 0; i < this.TAM; i++) {
      if (this.m[i] === n) {
        return true;
      }
    }
    return false;
  }

  public somarValores(): number {
    let soma: number = 0;
    for (let i = 0; i < this.TAM; i++) {
      soma += this.m[i];
    }

    return soma;
  }

  public contarOcorrencias(n: number): number {
    let contador: number = 0;
    for (let i = 0; i < this.TAM; i++) {
      if (this.m[i] === n) contador++;
    }
    return contador;
  }

  public listarParidade(): string {
    let paridade: string = "";

    for (let i = 0; i < this.TAM; i++) {
      if (this.m[i] % 2 === 0) {
        paridade += `${this.m[i]} é par\n`;
      } else {
        paridade += `${this.m[i]} é ímpar\n`;
      }
    }

    return paridade;
  }
}

let matriz = new MatrizDeInteiros();

console.log(matriz.toString());
console.log(matriz.isPresente(2));
console.log(matriz.somarValores());
console.log(matriz.contarOcorrencias(2));
console.log(matriz.listarParidade());
