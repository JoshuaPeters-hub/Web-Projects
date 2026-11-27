const container = document.querySelector(".container"),
        screen = document.querySelector(".screen"),
        keys = document.querySelectorAll(".keys, .space-bar");


    function clickKey(e) {
        console.log(e.target.textContent);
        e.target.classList.add("clicked");
        if (e.target.textContent == "SPACE") {
            screen.textContent += '\xa0';
        } else {
            screen.textContent += e.target.textContent;
        }

        setTimeout(() => {
            e.target.classList.remove("clicked");
          }, 120);
    }

keys.forEach(key => key.addEventListener("click", clickKey));