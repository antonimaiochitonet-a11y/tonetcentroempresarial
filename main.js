// Formulário de visita: monta a mensagem e abre o WhatsApp
(function () {
  var WA = "5547999433040";
  var form = document.getElementById("visita");
  if (form) {
    var err = form.querySelector(".form__err");
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var f = form.elements;
      var nome = f.nome.value.trim();
      if (!nome) { err.hidden = false; f.nome.focus(); return; }
      err.hidden = true;
      var linhas = ["Olá! Gostaria de agendar uma visita ao Centro Empresarial Tonet.", "", "Nome: " + nome];
      if (f.area.value.trim()) linhas.push("Área de atuação: " + f.area.value.trim());
      if (f.data.value) {
        var p = f.data.value.split("-");
        linhas.push("Dia preferido: " + p[2] + "/" + p[1] + "/" + p[0]);
      }
      if (f.periodo.value) linhas.push("Período: " + f.periodo.value);
      if (f.msg.value.trim()) linhas.push("", f.msg.value.trim());
      window.open("https://wa.me/" + WA + "?text=" + encodeURIComponent(linhas.join("\n")), "_blank", "noopener");
    });
  }

  // Galeria ampliada
  var box = document.getElementById("lightbox");
  if (box && box.showModal) {
    var img = box.querySelector("img");
    var cap = box.querySelector(".lightbox__cap");
    document.querySelectorAll(".gallery__item").forEach(function (b) {
      b.addEventListener("click", function () {
        img.src = b.dataset.full;
        img.alt = b.querySelector("img").alt;
        cap.textContent = b.dataset.caption || "";
        box.showModal();
      });
    });
    box.querySelector(".lightbox__close").addEventListener("click", function () { box.close(); });
    box.addEventListener("click", function (e) { if (e.target === box) box.close(); });
  }
})();
