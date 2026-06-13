document.addEventListener("DOMContentLoaded", () => {
    console.log("Rosa do Deserto carregada com sucesso 🌹");
});
const chatPopupBtn = document.getElementById('chatPopupBtn');
const chatContainer = document.getElementById('chatContainer');
const closeChatBtn = document.getElementById('closeChatBtn');
const chatBox = document.getElementById('chatBox');
const userInput = document.getElementById('userInput');
const sendBtn = document.getElementById('sendBtn');

chatPopupBtn.addEventListener('click', () => {
    chatContainer.classList.add('open');
    chatPopupBtn.style.display = 'none';
});

closeChatBtn.addEventListener('click', () => {
    chatContainer.classList.remove('open');
    chatPopupBtn.style.display = 'flex';
});

function appendMessage(text, sender){
    const div = document.createElement('div');
    div.classList.add('message', `${sender}-message`);
    div.innerText = text;
    chatBox.appendChild(div);
    chatBox.scrollTop = chatBox.scrollHeight;
}

function getBotResponse(msg){

    msg = msg.toLowerCase();

    if(msg.includes("oi") || msg.includes("olá")){
        return "Olá! Seja bem-vindo(a) à Rosa do Deserto 🌹";
    }

    if(msg.includes("entrega")){
        return "Realizamos entregas em todo o Rio de Janeiro.";
    }

    if(msg.includes("buquê")){
        return "Temos diversos modelos de buquês em nosso catálogo.";
    }

    if(msg.includes("contato")){
        return "Você pode falar conosco pelo WhatsApp disponível no topo do site.";
    }

    return "Desculpe, ainda estou aprendendo. Entre em contato pelo WhatsApp para um atendimento completo.";
}

function handleSendMessage(){

    const text = userInput.value;

    if(text.trim() === '') return;

    appendMessage(text,'user');

    userInput.value='';

    setTimeout(() => {
        appendMessage(getBotResponse(text),'bot');
    },500);
}

sendBtn.addEventListener('click', handleSendMessage);

userInput.addEventListener('keypress', function(e){

    if(e.key === 'Enter'){
        handleSendMessage();
    }

});