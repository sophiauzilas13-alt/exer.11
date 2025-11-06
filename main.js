async function chamar() {
    const id = Math.floor(Math.random() * 50);
    const resposta = `https://api.disneyapi.dev/character/${id}`;
    const resp = await fetch(resposta);
    const obj = await resp.json();
    const person = obj.data;
    document.getElementById(
        "personagem"
    ).innerHTML = `<img src="${person.imageUrl}">`;
    document.getElementById(
        "nome"
    ).innerHTML = `Nome do Personagem: ${person.name}`;
    Document.getElementById("MeuBotão").addEventListener("Click", chamar);

}
chamar()