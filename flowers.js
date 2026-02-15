window.addEventListener("load", () => {

    document.body.classList.remove("not-loaded");
  
    const flowers = document.querySelector(".flowers");
    if (flowers) flowers.style.display = "block";
  
    const el = document.getElementById("typeText");
    const gif = document.getElementById("loveGif");
  
    const message = "hak had lwerd ayayay db 12 you deserve it nte naesa db fdiscord ayayay 🤍🐇";
    let i = 0;
    const speed = 60;
  
    function typeWriter() {
      if (i < message.length) {
        el.textContent += message[i];
        i++;
        setTimeout(typeWriter, speed);
      } 
      else {
        gif.classList.add("show");
      }
    }
  
    setTimeout(typeWriter, 1200);
  });
gif.classList.add("show");
document.getElementById("loveGif")?.classList.add("show");


  
  