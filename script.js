const botaoinfo = document.getElementById('btn-info');

const infofront = document.getElementById('front');
const infoback = document.getElementById('back');

botaoinfo.addEventListener('click', info)

function info() {
    alert("----- Intuito da página -----\nPagina de Login desenvolvida para teste de conexao com um backend, seja ele em PHP, NodeJS, Python, etc.\nO objetivo dessa página é facilitar o teste de conexões, por isso não há cadastro de usuários, apenas um login estático.\n\n----- Credenciais abaixo -----\nUsuário: admin\nSenha: admin123");
};

infofront.addEventListener('click', exfront) 
    function exfront() {
        alert("Front-end:\n\nO front-end é a parte visual de um site ou programa. Ele é responsável por tudo que o usuário vê e com o que ele interage, como botões, formulários, textos e imagens, garantindo a experiência do usuário.");
    };

infoback.addEventListener('click', exback)
    function exback() {
        alert("Back-end:\n\nO back-end é a parte do site ou programa que o usuário não vê. Ele é responsável por processar dados, controlar o funcionamento do sistema, armazenar informações e enviar respostas para o front-end.");
    }
