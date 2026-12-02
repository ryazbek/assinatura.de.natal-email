// Configuração do EmailJS
// A chave pública e o serviço são os mesmos do gerador padrão.
// TEMPLATE_ID: crie no EmailJS um template novo com o conteúdo de
// template-emailjs-natal.html e coloque o ID dele aqui.
const EMAILJS_PUBLIC_KEY = "cSoci5LgPAuAK5gcg";
const EMAILJS_SERVICE_ID = "service_eegaehm";
const EMAILJS_TEMPLATE_ID = "COLOQUE_AQUI_O_ID_DO_TEMPLATE_DE_NATAL";

// Imagem de Natal hospedada no GitHub (precisa ser um link público e absoluto)
const IMAGEM_NATAL = "https://raw.githubusercontent.com/ryazbek/assinatura.de.natal-email/main/logo_boas_festas_2027.png";
const DOMINIO = "@ryazbek.com.br";

function escapeHtml(texto) {
    return String(texto)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}

function lerDados() {
    let conta = document.getElementById("email").value.trim();
    if (conta.toLowerCase().endsWith(DOMINIO)) {
        conta = conta.slice(0, -DOMINIO.length);
    }
    const telefone = document.getElementById("telefone").value.trim();
    const celular = document.getElementById("celular").value.trim();
    return {
        nome: document.getElementById("nome").value.trim(),
        cargo: document.getElementById("cargo").value.trim(),
        conta: conta,
        email: conta ? conta + DOMINIO : "",
        telefone: telefone,
        celular: celular,
        telefoneCompleto: celular ? telefone + " | Celular: " + celular : telefone,
        endereco: document.getElementById("endereco").value.trim()
    };
}

// Mesmo HTML do template do EmailJS (template-emailjs-natal.html)
function montarAssinatura(d) {
    const nome = escapeHtml(d.nome || "Seu Nome");
    const cargo = escapeHtml(d.cargo || "Seu Cargo");
    const email = escapeHtml(d.email || "seu.email" + DOMINIO);
    const tel = escapeHtml(d.telefoneCompleto || "Seu Telefone");
    const endereco = escapeHtml(d.endereco || "Endereço da obra ou escritório");
    const cinza = "font-family: arial, helvetica, sans-serif; font-size: 8pt; color: #9f9f9f;";

    return `
<table class="MsoNormalTable" style="width: 649px; border-collapse: collapse; border-spacing: 0px;" border="0" width="649" cellspacing="0" cellpadding="0">
<tbody>
<tr>
<td style="width: 347px; padding: 0cm 5pt;" valign="top">
<table class="MsoNormalTable" style="width: 323px; margin-left: 0.15pt;" border="0" cellspacing="0" cellpadding="0">
<tbody>
<tr>
<td style="width: 0px; padding: 0cm 5.4pt 0cm 0cm;" valign="top">&nbsp;</td>
<td style="width: 307px; border-right: 2.25pt solid rgb(174, 170, 170); padding: 0cm 5.4pt;" valign="top">
<p class="MsoNormal" style="margin: 0 0 0 -7.45pt; line-height: 105%;"><img src="${IMAGEM_NATAL}" width="317" height="104" alt="R. Yazbek: Boas Festas e um Feliz 2027!" style="display: block; border: 0;"></p>
</td>
</tr>
</tbody>
</table>
</td>
<td style="width: 271px; padding: 0cm 5pt;" valign="top">
<p style="margin: 0;"><strong><span style="font-family: arial, helvetica, sans-serif;"><br>${nome}</span></strong><br><span style="font-family: arial, helvetica, sans-serif; font-size: 10pt;">${cargo}</span><br><span style="${cinza}"><a style="color: #9f9f9f;" href="mailto:${email}">${email}</a> - <a style="color: #9f9f9f;" href="http://www.ryazbek.com.br/">www.ryazbek.com.br</a><br>Telefone: ${tel}</span><br><span style="${cinza}">Endere&ccedil;o: ${endereco}</span></p>
</td>
</tr>
<tr>
<td colspan="2" style="padding: 8pt 5pt 0 5pt; text-align: center;" align="center">
<p style="margin: 0; font-family: arial, helvetica, sans-serif; font-size: 9pt; color: #555555;">Encerraremos nossas atividades em <strong>18/12/2026</strong>, retornando normalmente no dia <strong>04/01/2027</strong>.</p>
<p style="margin: 2pt 0 0 0; font-family: georgia, 'times new roman', serif; font-size: 10pt; font-style: italic; color: #1e6e37;">Desejamos um Feliz Natal e Pr&oacute;spero Ano Novo.</p>
</td>
</tr>
</tbody>
</table>`;
}

function atualizarPrevia() {
    document.getElementById("signature").innerHTML = montarAssinatura(lerDados());
}

function camposFaltando(d) {
    const faltando = [];
    if (!d.nome) faltando.push("Nome");
    if (!d.cargo) faltando.push("Cargo");
    if (!d.conta) faltando.push("E-mail");
    if (!d.telefone) faltando.push("Telefone");
    if (!d.endereco) faltando.push("Endereço");
    return faltando;
}

async function copiarAssinatura() {
    const d = lerDados();
    const faltando = camposFaltando(d);
    if (faltando.length) {
        Swal.fire("Faltam dados", "Preencha: " + faltando.join(", ") + ".", "warning");
        return;
    }
    const html = montarAssinatura(d);
    const texto = document.getElementById("signature").innerText;
    try {
        if (navigator.clipboard && window.ClipboardItem) {
            await navigator.clipboard.write([
                new ClipboardItem({
                    "text/html": new Blob([html], { type: "text/html" }),
                    "text/plain": new Blob([texto], { type: "text/plain" })
                })
            ]);
        } else {
            const preview = document.getElementById("signature");
            const range = document.createRange();
            range.selectNodeContents(preview);
            const sel = window.getSelection();
            sel.removeAllRanges();
            sel.addRange(range);
            document.execCommand("copy");
            sel.removeAllRanges();
        }
        Swal.fire({
            title: "Assinatura copiada!",
            html: "No Outlook, vá em <strong>Arquivo &gt; Opções &gt; Email &gt; Assinaturas</strong>, clique em <strong>Nova</strong> e cole (Ctrl+V).",
            icon: "success"
        });
    } catch (erro) {
        console.error("Erro ao copiar:", erro);
        Swal.fire("Não foi possível copiar", "Selecione a prévia com o mouse e use Ctrl+C.", "error");
    }
}

function enviarAssinatura(event) {
    event.preventDefault();
    const d = lerDados();
    const faltando = camposFaltando(d);
    if (faltando.length) {
        Swal.fire("Faltam dados", "Preencha: " + faltando.join(", ") + ".", "warning");
        return;
    }
    if (EMAILJS_TEMPLATE_ID.startsWith("COLOQUE_AQUI")) {
        Swal.fire("Envio ainda não configurado", "O template de Natal do EmailJS ainda não foi definido. Use o botão Copiar assinatura ou fale com o TI.", "info");
        return;
    }

    const botao = document.getElementById("sendButton");
    botao.disabled = true;
    botao.textContent = "Enviando...";

    const templateParams = {
        nome_html: d.nome,
        cargo_html: d.cargo,
        user_html: d.email,
        tel_html: d.telefoneCompleto,
        address_html: d.endereco
    };

    emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, templateParams)
        .then(function () {
            Swal.fire({
                title: "Sucesso!",
                text: "A assinatura de Natal foi enviada para " + d.email + ".",
                icon: "success",
                confirmButtonText: "OK"
            }).then(function () {
                window.location.href = "obrigado.html";
            });
        })
        .catch(function (erro) {
            console.error("Erro ao enviar e-mail:", erro);
            Swal.fire("Erro!", "Ocorreu um erro ao enviar a assinatura: " + (erro && erro.text ? erro.text : "erro desconhecido"), "error");
        })
        .finally(function () {
            botao.disabled = false;
            botao.textContent = "Enviar para meu e-mail";
        });
}

document.addEventListener("DOMContentLoaded", function () {
    emailjs.init({ publicKey: EMAILJS_PUBLIC_KEY });

    document.querySelectorAll("#signatureForm input").forEach(function (input) {
        input.addEventListener("input", atualizarPrevia);
    });
    document.getElementById("signatureForm").addEventListener("submit", enviarAssinatura);
    document.getElementById("copyButton").addEventListener("click", copiarAssinatura);
    document.getElementById("clearForm").addEventListener("click", function (event) {
        event.preventDefault();
        document.getElementById("signatureForm").reset();
        atualizarPrevia();
    });

    atualizarPrevia();
});
