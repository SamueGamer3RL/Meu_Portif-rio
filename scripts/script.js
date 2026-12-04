 const formContato = document.getElementById("formContato");

const feedback = document.getElementById("feedbackContato");

formContato.addEventListener("submit", (event) => {
    //Impedir de que a pagina recarregue sem as informações
    event.preventDefault();

    const nome = document.getElementById("nomeVisitante").value.trim(); 
    const mensagem = document.getElementById("msgVisitante").value.trim();

    const mensagemErro = document.getElementById("validarmsg");

    //.value.trim() é para impedir que alguém envie mensagens em branco
    if (nome === "" && mensagem === ""){
        mensagemErro.textContent = "Infelizmente há campos vazios, por favor preencha corretamente:";
        mensagemErro.style.color = "#f11818";
        return;
    } 

    //Formatar campo telefone
    const telefone = "5534999999999";
    const textoFormato = "Texto vai aqui";
    
    //Formato url do whatsapp
    const urlWhatsapp = `https://wa.me?phone=${telefone}&$text=${encodeURIComponent(textoFormatado)}`;

    feedback.textContent = "Redirecionando para o ZapZap";
    feedback.style.color = "#4ade80";

    window.open(urlWhatsapp, "blank");
    formContato.reset();
});