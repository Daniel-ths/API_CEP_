
document.addEventListener('DOMContentLoaded', () => {


    const cepForm = document.getElementById('cepForm');
    const cepInput = document.getElementById('cepInput');
    const resultCard = document.getElementById('resultCard');
    const loader = document.getElementById('loader');
    const errorMessage = document.getElementById('errorMessage');


    const resultFields = {
        logradouro: document.querySelector('[data-logradouro]'),
        bairro: document.querySelector('[data-bairro]'),
        cidade: document.querySelector('[data-cidade]'),
        estado: document.querySelector('[data-estado]'),
        cep: document.querySelector('[data-cep]'),
        ddd: document.querySelector('[data-ddd]'),
    };


    cepInput.addEventListener('input', (e) => {
        let value = e.target.value;
        value = value.replace(/\D/g, ''); 
        value = value.replace(/^(\d{5})(\d)/, '$1-$2'); 
        e.target.value = value;
    });


    cepForm.addEventListener('submit', async (event) => {
        event.preventDefault(); 

        const cep = cepInput.value.replace(/\D/g, ''); 


        resultCard.classList.add('hidden');
        errorMessage.classList.add('hidden');
        loader.classList.remove('hidden');


        if (cep.length !== 8) {
            showError('CEP inválido. Digite 8 números.');
            return;
        }

        try {

            const response = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
            const data = await response.json();


            if (data.erro) {
                showError('Endereço não encontrado para o CEP informado.');
            } else {

                displayAddress(data);
            }
        } catch (error) {

            showError('Não foi possível realizar a consulta. Verifique sua conexão.');
        } finally {

            loader.classList.add('hidden');
        }
    });


    function displayAddress(data) {
        resultFields.logradouro.textContent = data.logradouro || 'N/A';
        resultFields.bairro.textContent = data.bairro || 'N/A';
        resultFields.cidade.textContent = data.localidade || 'N/A';
        resultFields.estado.textContent = data.uf || 'N/A';
        resultFields.cep.textContent = data.cep || 'N/A';
        resultFields.ddd.textContent = data.ddd || 'N/A';

        resultCard.classList.remove('hidden');
    }


    function showError(message) {
        errorMessage.textContent = message;
        errorMessage.classList.remove('hidden');
        loader.classList.add('hidden'); 
    }
});