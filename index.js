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

document.addEventListener("DOMContentLoaded", function () {
  salvarUsuariosNoLocalStorage();
  exibirUsuarios();
});

function salvarUsuariosNoLocalStorage() {
  const usuariosSalvos = obterUsuariosDoLocalStorage();
  if (usuariosSalvos.length === 0) {
    const usuarios = [
      new User(
        "1",
        "Samuel",
        "https://i.pinimg.com/1200x/93/7d/32/937d32f5d10a121c4a70df428a1c2dc9.jpg"
      ),
      new User("2", "Matheus"),
      new User(
        "3",
        "Taylan",
        "https://i.pinimg.com/736x/8a/60/a1/8a60a1c33bac707baf4183605eb885de.jpg"
      ),
      new User("4", "Richard"),
      new User(
        "5",
        "Debora",
        "https://i.pinimg.com/originals/37/4f/c4/374fc4ae6314bdf9c283340a0088886c.jpg"
      ),
    ];

    localStorage.setItem("usuarios", JSON.stringify(usuarios));
  }
}

function exibirUsuarios() {
  const usuariosSalvos = obterUsuariosDoLocalStorage();
  const listaPerfis = document.getElementById("profile-list");
  listaPerfis.innerHTML = "";

  if (usuariosSalvos && usuariosSalvos.length > 0) {
    usuariosSalvos.forEach((usuario) => {
      const userElement = document.createElement("div");
      userElement.classList.add("user-profile");

      const profilePicture = usuario.profilePictureUrl
        ? `<img src="${usuario.profilePictureUrl}" alt="${usuario.name}">`
        : `<div class="profile-initial">${usuario.nameInitial}</div>`;

      userElement.innerHTML = `
                <button onclick="redirecionarParaChat('${usuario.id}')">
                    ${profilePicture}
                    <span>${usuario.name}</span>
                </button>
            `;
      listaPerfis.appendChild(userElement);
    });
  }
}

function redirecionarParaChat(userId) {
  const usuarios = obterUsuariosDoLocalStorage();
  const usuario = usuarios.find((user) => user.id === userId);

  if (usuario) {
    const url = usuario.generateURL();
    window.location.href = url;
  } else {
    console.error("Usuário não encontrado!");
  }
}

function obterUsuariosDoLocalStorage() {
  const usuariosJSON = localStorage.getItem("usuarios");
  if (!usuariosJSON) return [];

  const usuarios = JSON.parse(usuariosJSON);
  return usuarios.map(
    (user) => new User(user.id, user.name, user.profilePictureUrl)
  );
}
