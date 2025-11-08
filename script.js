class ContaBancaria {
    #saldo;

    constructor() {
        this.#saldo = 0;
    }

    depositar(valor) {
        if (valor > 0) {
            this.#saldo += valor;
        } else {
            alert("Valor inválido para depósito!");
        }
    }

    sacar(valor) {
        if (this.temSaldoParaSacar(valor)) {
            this.#saldo -= valor;
        } else {
            alert("Saldo insuficiente!");
        }
    }

    temSaldoParaSacar(valor) {
        return valor <= this.#saldo;
    }

    get saldo() {
        return this.#saldo;
    }
}

class CaixaEletronico {
    constructor(conta) {
        this.conta = conta;
    }

    depositar() {
        const valorDeposito = parseFloat(document.getElementById("valorDeposito").value);
        if (!isNaN(valorDeposito)) {
            this.conta.depositar(valorDeposito);
            this.mostrarSaldo(this.conta.saldo);
            document.getElementById("valorDeposito").value = "";
        } else {
            alert("Digite um valor válido para depósito!");
        }
    }

    sacar() {
        const valorSaque = parseFloat(document.getElementById("valorSaque").value);
        if (!isNaN(valorSaque)) {
            this.conta.sacar(valorSaque);
            this.mostrarSaldo(this.conta.saldo);
            document.getElementById("valorSaque").value = "";
        } else {
            alert("Digite um valor válido para saque!");
        }
    }

    mostrarSaldo(saldo) {
        document.getElementById("saldo").textContent = `Saldo: R$ ${saldo.toFixed(2)}`;
    }
}

// Criar instâncias
const conta = new ContaBancaria();
const caixa = new CaixaEletronico(conta);
