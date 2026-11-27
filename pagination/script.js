const container = document.querySelector(".container"),
        angles = document.querySelectorAll(".leftangle_section .btn, .rightangle_section .btn"),
        leftAngles = document.querySelectorAll(".leftangle_section .btn"),
        pageNumbers = document.querySelectorAll(".pagenumber_section .btn"),
        rightAngles = document.querySelectorAll(".rightangle_section .btn");


    let btnIndex = 1;
    minMaxNumbers();

pageNumbers.forEach((btn, index) => {
    btn.addEventListener("click", (e) => {
        btn.classList.add("active");

        btnIndex = parseInt(e.target.id);
        
        clearButtons();
        minMaxNumbers();
    });
});

angles.forEach((btn) => {
    btn.addEventListener("click", (e) => {
        if(e.target.parentNode.id == "left") {
            console.log("left");
            btnIndex = btn.classList.contains("left_angles") ? 1 : (btnIndex - 1);
        } else if (e.target.parentNode.id == "right") {
            console.log("right");
            btnIndex = btn.classList.contains("right_angles") ? pageNumbers.length : (btnIndex + 1);
        }
        
        minMaxNumbers();
        pageNumbers[btnIndex - 1].classList.add("active");
        clearButtons();

        console.log(btnIndex);
    });
});

function minMaxNumbers () {
    if (btnIndex < 1 || btnIndex == 1) {
        btnIndex = 1;
        leftAngles.forEach(angle => {
            angle.style.opacity = 0.5;
            angle.style.pointerEvents = "none";
        });
    } else {
        leftAngles.forEach(angle => {
            angle.style.opacity = 1;
            angle.style.pointerEvents = "auto";
        });
    }
    
    if (btnIndex > (pageNumbers.length) || btnIndex == pageNumbers.length) {
        btnIndex = pageNumbers.length;
        rightAngles.forEach(angle => {
            angle.style.opacity = 0.5;
            angle.style.pointerEvents = "none";
        });
    } else {
        rightAngles.forEach(angle => {
            angle.style.opacity = 1;
            angle.style.pointerEvents = "auto";
        });
    }
}

function clearButtons () {
    pageNumbers.forEach((btn2,index2) => {
        btnIndex !== (index2 + 1) && btn2.classList.remove("active");
    });
}

















// //   Loop through each option 
// playerSelection.forEach((image, index) => {
//     image.addEventListener("click", (e) => {
//         image.classList.add("active");

//         playerImg.src = cpuImg.src = "./images/rock.png";
//         result.textContent = "Wait...";

//         playerSelection.forEach((image2, index2) => {
//             index !== index2 && image2.classList.remove("active");
//         });

//         container.classList.add("start");

//         setTimeout(() => {
//             container.classList.remove("start");

//             playerImg.src = e.target.querySelector("img").src;

//             let randomNumber = Math.floor(Math.random() * 3);

//             let cpuImages = ["images/rock.png", "images/paper.png", "images/scissors.png"];

//             cpuImg.src = cpuImages[randomNumber];

//             cpuValue = ["R","P","S"][randomNumber];

//             userValue = ["R","P","S"][index];

//             let allResults = {
//                 RR: "Draw",
//                 RP: "Cpu",
//                 RS: "User",
//                 PP: "Draw",
//                 PR: "User",
//                 PS: "Cpu",
//                 SS: "Draw",
//                 SR: "Cpu",
//                 SP: "User",
//             }

//             let combinedResult = allResults[userValue + cpuValue];

//             let gameResult = userValue === cpuValue ? "Match Draw" : `${combinedResult} Won!!`;

//             result.textContent = gameResult;
            
//         }, 2500);

//     })
// });