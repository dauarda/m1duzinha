// Animação suave de entrada
document.addEventListener("DOMContentLoaded", () => {
    const blocos = document.querySelectorAll(".bloco");
    blocos.forEach((bloco, i) => {
      setTimeout(() => {
        bloco.style.opacity = "1";
        bloco.style.transform = "translateY(0)";
      }, i * 200);
    });
  });
  
  // Modo de alto contraste para acessibilidade
  const botaoContraste = document.getElementById("modoContraste");
  botaoContraste.addEventListener("click", () => {
    document.body.classList.toggle("contraste");
  });
  
  // Efeito de brilho nas janelas
  const janela = document.querySelector(".janela");
  janela.addEventListener("mousemove", (e) => {
    const x = e.clientX / window.innerWidth;
    const y = e.clientY / window.innerHeight;
    janela.style.boxShadow = `${(x - 0.5) * 40}px ${(y - 0.5) * 40}px 40px rgba(0,119,182,0.4)`;
  });
  
  janela.addEventListener("mouseleave", () => {
    janela.style.boxShadow = "0 0 30px rgba(0,119,182,0.4)";
  });