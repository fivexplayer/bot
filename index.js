const { Client, LocalAuth } = require('whatsapp-web.js');
const qrcode = require('qrcode-terminal');
const express = require('express');
const fetch = require('node-fetch');
const fs = require('fs');

const client = new Client({
    authStrategy: new LocalAuth()
});

// Arquivo para registrar números que já geraram teste
const arquivoTestes = 'testes.json';

// Carregar dados existentes
let testesGerados = new Set();
if (fs.existsSync(arquivoTestes)) {
    const dados = JSON.parse(fs.readFileSync(arquivoTestes));
    testesGerados = new Set(dados);
}

// Função para salvar no arquivo
function salvarTestes() {
    fs.writeFileSync(arquivoTestes, JSON.stringify([...testesGerados], null, 2));
}

// Exibir QR Code para login
client.on('qr', (qr) => {
    qrcode.generate(qr, { small: true });
});

// Confirmação de inicialização
client.on('ready', () => {
    console.log('FiveXplayer está online!');
});

// Fluxo de atendimento
client.on('message', async msg => {
    const chat = await msg.getChat();
    const texto = msg.body.toLowerCase();
    const numero = msg.from;

    // Boas-vindas humanizada
    if (texto.includes('oi') || texto.includes('olá') || texto.includes('bom dia')) {
        chat.sendMessage(
            `👋 Seja bem-vindo(a) ao *FiveXplayer*!\n\n` +
            `Escolha uma opção:\n` +
            `1️⃣ Teste grátis\n` +
            `2️⃣ Planos disponíveis\n` +
            `3️⃣ Quero contratar\n` +
            `4️⃣ Tutoriais IPTV\n` +
            `5️⃣ Suporte`
        );
    }

    // Opção 1 - Teste grátis (restrito a 1 por número e persistente)
    if (texto === '1') {
        if (testesGerados.has(numero)) {
            chat.sendMessage("⚠️ Você já gerou um teste grátis anteriormente. Para contratar um plano, digite *2* ou *3*.");
            return;
        }

        try {
            const response = await fetch("https://officezum.xyz/api/chatbot/kRXDg6qLex/BV4D3rLaqZ", {
                method: "POST"
            });
            const data = await response.json();

            // Mensagem única com todas as informações
            const mensagem = 
`📺 Seja bem-vindo(a)!

🔐 Seus dados de acesso:
✅ Usuário: ${data.username}
✅ Senha: ${data.password}
📶 Conexões: ${data.connections}
🗓️ Vencimento: ${data.createdAtFormatted}
💵 Valor do plano: R$ 0,00
💳 Assinar/Renovar: https://officezum.xyz/#/checkout/pKDNwRaWXl/VdWX7mM5D3

📲 Escolha a melhor forma para assistir:

🟢 Método 1 (Mais Fácil – Para TVs Smart)
Para LG, Samsung, Roku:
- Vá na loja de aplicativos da sua TV.
- Procure por “ABSOLUTO PLAYER” e instale.
- Abra o app e preencha:
  Provedor: t7x
  Usuário: ${data.username}
  Senha: ${data.password}
- Clique em Entrar e pronto!

🟡 Método 2 (Para Android – TV, Celular, Tablet)
Opção A – Pela Play Store (Recomendado):
- Procure por “CANALPLAY” na Play Store.
- Instale, abra e coloque seu usuário e senha.

Opção B – Pelo Navegador:
- Abra o navegador e digite: http://wtv.lat
- Escolha um aplicativo e clique para instalar.

Opção C – Usando o App “Downloader”:
- Instale o “Downloader by AFTVnews” na Play Store.
- Abra o app e digite o código: 5977238
- Siga os passos para instalar o app desejado.

🔴 Método 3 (Para Quem Já Tem Player Instalado)
- Players como XCIPTV, Smarters, etc:
- Abra o app, escolha “Login com DNS”.
- Use o DNS: ${data.dns}
- Preencha com seu usuário e senha.

🟢 *Link (M3U):* ${data.dns}/get.php?username=${data.username}&password=${data.password}&type=m3u_plus&output=mpegts
🟢 *Link Curto (M3U):* ${data.dns}/p/${data.username}/${data.password}/m3u
🟡 *Link (HLS):* ${data.dns}/get.php?username=${data.username}&password=${data.password}&type=m3u_plus&output=hls
🟡 *Link Curto (HLS):* ${data.dns}/p/${data.username}/${data.password}/hls
🔴 *Link (SSIPTV):* ${data.dns}/p/${data.username}/${data.password}/ssiptv

⏳ Seu teste é válido por 2 horas!
⚠️ Não perca tempo – renove antes do vencimento! 😊

💬 Precisa de ajuda? Estamos aqui! Só chamar.`;

            chat.sendMessage(mensagem);

            testesGerados.add(numero);
            salvarTestes();

        } catch (error) {
            chat.sendMessage("⚠️ Erro ao gerar o teste grátis. Tente novamente mais tarde.");
            console.error(error);
        }
    }

    // Opção 2 - Planos
    if (texto === '2') {
        chat.sendMessage(
            `📺 Planos disponíveis:\n\n` +
            `✅ 1 mês - R$ 19,90\n` +
            `✅ 3 meses - R$ 55,00\n` +
            `✅ 6 meses - R$ 110,00\n` +
            `✅ 12 meses - R$ 200,00\n\n` +
            `Digite *3* para contratar agora.`
        );
    }

    // Opção 3 - Quero contratar
    if (texto === '3') {
        chat.sendMessage(
            `🛒 Ótima escolha!\n\n` +
            `Em breve um atendente irá falar com você.\n\n` +
            `Para agilizar, responda:\n` +
            `- Onde pretende usar o IPTV? (Celular, TV Smart, TV Box, Computador)\n` +
            `- Qual plano deseja?\n\n` +
            `Assim já deixamos tudo pronto para o atendimento humano.`
        );
    }

    // Opção 4 - Tutoriais
    if (texto === '4') {
        chat.sendMessage(
            `📲 Tutoriais IPTV:\n\n` +
            `🟢 Smart TVs (LG, Samsung, Roku): instale o app *ABSOLUTO PLAYER* e entre com usuário e senha.\n\n` +
            `🟡 Android (Celular, Tablet, TV Box): instale o app *CANALPLAY* na Play Store e entre com usuário e senha.\n\n` +
            `🔴 Players já instalados (XCIPTV, Smarters, etc): escolha “Login com DNS” e use o DNS fornecido junto com usuário e senha.\n\n` +
            `💬 Precisa de ajuda? Digite *5* para suporte.`
        );
    }

    // Opção 5 - Suporte
    if (texto === '5') {
        chat.sendMessage(
            `📞 Suporte FiveXplayer:\n` +
            `Entre em contato pelo número: 62996581374`
        );
    }
});

// Inicializar servidor express (opcional)
const app = express();
app.listen(3000, () => {
    console.log('Servidor rodando na porta 3000');
});

client.initialize();