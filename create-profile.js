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
  const form = document.getElementById("create-profile-form");
  const backButton = document.getElementById("back-to-index");

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    const nameInput = document.getElementById("profile-name").value.trim();
    const pictureInput = document
      .getElementById("profile-picture-url")
      .value.trim();

    if (nameInput) {
      criarNovoPerfil(nameInput, pictureInput);
      alert("Perfil criado com sucesso!");
      window.location.href = "index.html";
    } else {
      alert("O nome do perfil é obrigatório.");
    }
  });

  backButton.addEventListener("click", function () {
    window.location.href = "index.html";
  });
});

function criarNovoPerfil(name, profilePictureUrl) {
  const usuarios = obterUsuariosDoLocalStorage();

  const newUser = new User(gerarIdUnico(), name, profilePictureUrl || "");

  usuarios.push(newUser);
  salvarUsuariosNoLocalStorage(usuarios);
}

function gerarIdUnico() {
  return Math.random().toString(10);
}

function obterUsuariosDoLocalStorage() {
  const usuariosJSON = localStorage.getItem("usuarios");
  if (!usuariosJSON) return [];
  return JSON.parse(usuariosJSON).map(
    (user) => new User(user.id, user.name, user.profilePictureUrl)
  );
}

function salvarUsuariosNoLocalStorage(usuarios) {
  localStorage.setItem("usuarios", JSON.stringify(usuarios));
}
