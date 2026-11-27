const container = document.querySelector(".container"),
      playerImg = document.querySelector(".player-img img"),
      cpuImg = document.querySelector(".cpu-img img"),
      result = document.querySelector("h1"),
      playerSelection = document.querySelectorAll(".option"),
      allImages = document.querySelectorAll(".img");


//   Loop through each option 
playerSelection.forEach((image, index) => {
    image.addEventListener("click", (e) => {
        image.classList.add("active");

        playerImg.src = cpuImg.src = "./images/rock.png";
        result.textContent = "Wait...";

        playerSelection.forEach((image2, index2) => {
            index !== index2 && image2.classList.remove("active");
        });

        container.classList.add("start");

        setTimeout(() => {
            container.classList.remove("start");

            playerImg.src = e.target.querySelector("img").src;

            let randomNumber = Math.floor(Math.random() * 3);

            let cpuImages = ["images/rock.png", "images/paper.png", "images/scissors.png"];

            cpuImg.src = cpuImages[randomNumber];

            cpuValue = ["R","P","S"][randomNumber];

            userValue = ["R","P","S"][index];

            let allResults = {
                RR: "Draw",
                RP: "Cpu",
                RS: "User",
                PP: "Draw",
                PR: "User",
                PS: "Cpu",
                SS: "Draw",
                SR: "Cpu",
                SP: "User",
            }

            let combinedResult = allResults[userValue + cpuValue];

            let gameResult = userValue === cpuValue ? "Match Draw" : `${combinedResult} Won!!`;

            result.textContent = gameResult;
            
        }, 2500);

    })
});