class User {
  constructor(id, name, profilePictureUrl = "") {
    this.id = id;
    this.name = name;
    this.profilePictureUrl = profilePictureUrl;
  }

  get nameInitial() {
    return this.name.charAt(0).toUpperCase();
  }

  generateURL() {
    return `chat.html?id=${this.id}`;
  }
}

class Message {
  constructor(content, authorId, createdAt = new Date()) {
    this.content = content;
    this.authorId = authorId;
    this.createdAt = createdAt;
  }
}

document.addEventListener("DOMContentLoaded", function () {
  const usuario = obterUsuarioDaURL();

  exibirUsuarioAtual(usuario);
  exibirMensagens(usuario);

  const sendButton = document.getElementById("send-message");
  sendButton.addEventListener("click", function () {
    enviarMensagem(usuario);
  });

  const messageField = document.getElementById("message-field");
  messageField.addEventListener("keypress", function (event) {
    if (event.key === "Enter") {
      enviarMensagem(usuario);
    }
  });

  const backButton = document.getElementById("back-button");
  backButton.addEventListener("click", function () {
    window.location.href = "index.html";
  });

  window.addEventListener("storage", function (event) {
    if (event.key === "mensagens") {
      exibirMensagens(usuario); 
    }
  });
});

function obterUsuarioDaURL() {
  const urlParams = new URLSearchParams(window.location.search);
  const userId = urlParams.get("id");
  const usuarios = obterUsuariosDoLocalStorage();
  const usuario = usuarios.find((u) => u.id === userId);

  if (!usuario) {
    window.location.href = "index.html";
  }

  return usuario;
}

function exibirUsuarioAtual(usuario) {
  const profilePicture = usuario.profilePictureUrl
    ? `<img src="${usuario.profilePictureUrl}" alt="${usuario.name}">`
    : `<div class="profile-initial">${usuario.nameInitial}</div>`;

  document.getElementById("user-profile").innerHTML = `
        ${profilePicture}
        <span>${usuario.name}</span>
    `;
}

function exibirMensagens(usuarioAtual) {
  const mensagensSalvas = obterMensagensDoLocalStorage();
  const usuarios = obterUsuariosDoLocalStorage();
  const containerMensagens = document.getElementById("messages");
  containerMensagens.innerHTML = "";

  mensagensSalvas.forEach((msg) => {
    const autor = usuarios.find((u) => u.id === msg.authorId);
    
    const isCurrentUser = autor && autor.id === usuarioAtual.id; 

    const profilePicture = autor?.profilePictureUrl
      ? `<img id="image-chat" src="${autor.profilePictureUrl}" alt="${autor.name}">`
      : `<div class="profile-initial">${autor?.nameInitial || "?"}</div>`;

    const dataHora = new Date(msg.createdAt).toLocaleString();
    const messageElement = document.createElement("div");
    messageElement.classList.add("message");
    
    if (isCurrentUser) { 
      messageElement.classList.add("current-user-message");
    }

    messageElement.innerHTML = `
            <div class="message-header">
                ${profilePicture}
                <strong>${autor?.name || "Desconhecido"}</strong>
            </div>
            <br>
            <div class="message-content">${msg.content}</div>
            <br>
            <div class="message-timestamp"><small>${dataHora}</small></div>
        `;

    containerMensagens.appendChild(messageElement);
  });
}

function enviarMensagem(usuario) {
  const mensagemInput = document.getElementById("message-field");
  const mensagemContent = mensagemInput.value.trim();

  if (mensagemContent) {
    const novaMensagem = new Message(mensagemContent, usuario.id);
    const mensagensSalvas = obterMensagensDoLocalStorage();
    mensagensSalvas.push(novaMensagem);

    salvarMensagensNoLocalStorage(mensagensSalvas);

    mensagemInput.value = "";
    exibirMensagens(usuario);
  }
}

function salvarMensagensNoLocalStorage(mensagens) {
  localStorage.setItem("mensagens", JSON.stringify(mensagens));
}

function obterMensagensDoLocalStorage() {
  const mensagens = localStorage.getItem("mensagens");
  return mensagens ? JSON.parse(mensagens) : [];
}

function obterUsuariosDoLocalStorage() {
  const usuariosJSON = localStorage.getItem("usuarios");
  if (!usuariosJSON) return [];

  const usuarios = JSON.parse(usuariosJSON);
  return usuarios.map(
    (user) => new User(user.id, user.name, user.profilePictureUrl)
  );
}