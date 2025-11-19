function SerieFibonacci() {
    let n = 8;
    let a = 0, b = 1, c;
    let resultado = "Serie: " + a + ", " + b;
    for (let i = 2; i < n; i++) {
        c = a + b;
        resultado += ", " + c;
        a = b;
        b = c;
    }
    alert(resultado);
}
SerieFibonacci();