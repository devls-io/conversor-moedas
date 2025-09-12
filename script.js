class CurrencyConverter{
     currencies = [
        { code: "BRL", name: "Reais Brasileiros" },
        { code: "USD", name: "Dólares Americanos" },
        { code: "EUR", name: "Euros" },
        { code: "GBP", name: "Libra Esterlina" },
        { code: "ARS", name: "Peso Argentino" },
        { code: "JPY", name: "Iene Japonês" },
        
    ]; 

    constructor(){
        this.exchangeRates = null
        this.currentBaseCurrency = null
        this.form = document.getElementById("form")
        this.resultElement = document.getElementById("Result")
        this.selectOrigin = document.getElementById("selectOrigin")
        this.selectDestiny = document.getElementById("selectDestiny")
        this.inputNumber = document.getElementById("inputNumber")

        this.populateSelects() // monta os selects do HTML
        this.init() // Inicia os eventos
    }

    populateSelects(){
        this.currencies.forEach(currency=> {
            // Opções de Moeda de Origem
            const optionOrigin = document.createElement("option")
            optionOrigin.value = currency.code
            optionOrigin.textContent = `${currency.code} (${currency.name})`
            this.selectOrigin.appendChild(optionOrigin)

            // Opções de moeda Destino
            const optionDestiny = document.createElement("option")
            optionDestiny.value = currency.code
            optionDestiny.textContent = `${currency.code} (${currency.name})`
            this.selectDestiny.appendChild(optionDestiny)
            this.selectDestiny.value = "USD"

        })
    }

    init(){
        this.form.addEventListener("submit", (e)=> this.handleFormSubmit(e))

        // Limitar os numeros
        this.inputNumber.addEventListener("input", ()=> {
            const maxLength = 15
            if(this.inputNumber.value.length > maxLength){
                this.inputNumber.value = this.inputNumber.value.slice(0, maxLength)
            }
        })
    }

    async handleFormSubmit(e){
        e.preventDefault()

        const amount = parseFloat(this.inputNumber.value) // valor digitado
        const fromCurrency = this.selectOrigin.value // valor origem
        const toCurrency = this.selectDestiny.value // valor destino
        this.resultElement.textContent = ""
        this.resultElement.style.display = "block"
        this.resultElement.textContent = "Carregando..."

        if(isNaN(amount) || amount <= 0){        
            this.resultElement.textContent = "Por favor, insira um valor válido"
            return
          
        }

        // verificar se as moedas são iguais
        if (fromCurrency === toCurrency) {
        this.resultElement.textContent = "Selecione moedas de origem e destino diferentes.";
        return;
         }

        // ATENÇÃO: A chave da API foi removida por questões de segurança.
        // Obtenha sua chave gratuita em: https://www.exchangerate-api.com/
        
        const API_KEY = "SUA_CHAVE_AQUI";
        
        if (API_KEY === "SUA_CHAVE_AQUI") {
            this.resultElement.textContent = "Aviso: Chave da API inválida! Por favor, edite 'script.js' e insira sua chave pessoal.";
            return;
            }

        try{
            if(!this.exchangeRates || fromCurrency !== this.currentBaseCurrency){
                
                const url = `https://v6.exchangerate-api.com/v6/${API_KEY}/latest/${fromCurrency}`;
                const response = await fetch(url);
                const data = await response.json()



                if(data.result !== "success"){
                    this.resultElement.textContent = "Erro ao buscar a taxa de câmbio"
                    return
                }

                this.exchangeRates = data.conversion_rates;
                this.currentBaseCurrency = fromCurrency
            }

            const rate = this.exchangeRates?.[toCurrency];
            if(!rate){
                this.resultElement.textContent = "Moeda de destino não encontrada"
                return
            }

            const convertedAmount = (amount * rate).toFixed(2)
            this.resultElement.textContent = `${amount} ${fromCurrency} = ${convertedAmount} ${toCurrency}`;

            

        } catch(error){
            this.resultElement.textContent = "Erro ao conectar com a API"
        }
    }
}

document.addEventListener("DOMContentLoaded", ()=> new CurrencyConverter())
