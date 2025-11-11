document.addEventListener('DOMContentLoaded', () => {
    // 1. Definição das taxas de câmbio
    // As taxas são definidas em relação a uma base, que neste caso é o BRL (Real Brasileiro).
    // TAXA: 1 UNIDADE da chave PARA X UNIDADES da moeda base (BRL)
    const exchangeRates = {
        // Base: 1 BRL = 1 BRL
        'BRL': 1,
        // Exemplo de taxa: 1 USD vale 5.00 BRL
        'USD': 5.00, 
        // Exemplo de taxa: 1 EUR vale 5.50 BRL
        'EUR': 5.50 
    };

    // 2. Seleção dos elementos do DOM
    const amountInput = document.getElementById('amount');
    const fromCurrencySelect = document.getElementById('from-currency');
    const toCurrencySelect = document.getElementById('to-currency');
    const convertButton = document.getElementById('convert-btn');
    const resultDisplay = document.getElementById('result');

    // Função auxiliar para formatar o resultado como moeda
    function formatCurrency(amount, currencyCode) {
        let locale;
        switch (currencyCode) {
            case 'USD':
                locale = 'en-US';
                break;
            case 'EUR':
                locale = 'de-DE'; // Exemplo: Alemanha
                break;
            case 'BRL':
            default:
                locale = 'pt-BR';
                break;
        }
        return new Intl.NumberFormat(locale, {
            style: 'currency',
            currency: currencyCode
        }).format(amount);
    }

    // 3. Função principal de conversão
    function convertCurrency() {
        const amount = parseFloat(amountInput.value);
        const fromCurrency = fromCurrencySelect.value;
        const toCurrency = toCurrencySelect.value;

        // Validação da entrada
        if (isNaN(amount) || amount <= 0) {
            resultDisplay.textContent = 'Por favor, insira um valor válido.';
            return;
        }

        // Caso as moedas sejam iguais, retorna o valor original
        if (fromCurrency === toCurrency) {
            const formattedResult = formatCurrency(amount, toCurrency);
            resultDisplay.textContent = `${formattedResult}`;
            return;
        }

        // Verifica se a taxa da moeda de origem e de destino existe
        if (!exchangeRates[fromCurrency] || !exchangeRates[toCurrency]) {
            resultDisplay.textContent = 'Taxa de câmbio não disponível para uma das moedas.';
            return;
        }
        
        // --- Lógica de Conversão ---
        // Passo 1: Converter o valor de origem para a moeda base (BRL)
        // Valor_em_BRL = Valor_de_Origem * Taxa_da_Origem_para_BRL
        const amountInBaseCurrency = amount * exchangeRates[fromCurrency];

        // Passo 2: Converter da moeda base (BRL) para a moeda de destino
        // Valor_Final = Valor_em_BRL / Taxa_da_Destino_para_BRL
        const convertedAmount = amountInBaseCurrency / exchangeRates[toCurrency];

        // 4. Exibir o resultado
        const formattedAmount = formatCurrency(amount, fromCurrency);
        const formattedResult = formatCurrency(convertedAmount, toCurrency);

        resultDisplay.textContent = `${formattedAmount} é igual a ${formattedResult}`;
    }

    // 5. Adicionar o listener de evento ao botão
    convertButton.addEventListener('click', convertCurrency);

    // Opcional: Adicionar listener para permitir a conversão ao pressionar Enter no campo de valor
    amountInput.addEventListener('keypress', (event) => {
        if (event.key === 'Enter') {
            convertCurrency();
        }
    });

});