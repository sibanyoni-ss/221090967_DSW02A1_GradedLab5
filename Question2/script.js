// window.onload = function () {
//     let userSurname = document.getElementById("surname");
//     let selectedFont = document.getElementById("font");
//     let output = document.getElementById("output");
//     let fontSize = document.getElementById("font-size");
//     const blendBtn = document.getElementById("blend-btn");

//     blendBtn.addEventListener("click", function(){
//         output.innerHTML = "";
//         let surname = userSurname.value;
//         let font = selectedFont.value;

//         //console.log(surname);
        
//         let position;

//         if (document.getElementById("sequential").checked) {
//             position = "seq";
//         } else if (document.getElementById("random").checked) {
//             position = "rand";
//         } else if (document.getElementById("reverse").checked) {
//             position = "rev";
        
//         }

        
//         if (fontSelect.value === "Arial") {
//             font = "Arial";
//         } else if (fontSelect.value === "Comic Sans MS") {
//             font = "Comic Sans MS";
//         } else if (fontSelect.value === "Times New Roman") {
//             font = "Times New Roman";
//         }

//         for (let i = 0; i < surname.length; i++) {
//             const letter = surname[i];
//             //console.log(letter);
//             const span = document.createElement("span");
//             span.textContent = letter;

//             span.style.fontFamily = font;
//             span.style.position = "absolute";
//             span.style.color = colorPicker.value || color;

//             let fontSize = fontSizeInput.value || 16;
//             span.style.fontSize = fontSize + "px";
//             span.style.letterSpacing = letterSpacing.value + "px";
//             span.style.fontSize = letterSize.value + "px";


//             let x, y;

//             switch(position) {
//                 case "seq":
//                     x = (i + 1) * 15;
//                     y = (i + 1) * 15;
//                     break;

//                 case "rand":
//                     x = Math.floor(Math.random() * 300);
//                     y = Math.floor(Math.random() * 100);
//                     break;

//                 case "rev":
//                     const reverseIndex = surname.length - i;
//                     x = reverseIndex * 15;
//                     y = reverseIndex * 15;
//                     break;
//             }

//             span.style.left = x + "px";
//             span.style.top = y + "px";

//             output.appendChild(span);
//         }
//     })
// }

window.onload = function () {

    const surnameInput = document.getElementById("surname");
    const fontSelect = document.getElementById("font");
    const colorSelect = document.getElementById("color");
    const fontSizeInput = document.getElementById("font-size");
    const output = document.getElementById("output");
    const blendBtn = document.getElementById("blend-btn");

    blendBtn.addEventListener("click", function () {

        // Clear previous letters
        output.innerHTML = "";

        let surname = surnameInput.value;
        let font = fontSelect.value;
        let color = colorSelect.value;
        let fontSize = fontSizeInput.value || 16;

        let position;

        if (document.getElementById("sequential").checked) {
            position = "seq";
        } 
        else if (document.getElementById("random").checked) {
            position = "rand";
        } 
        else {
            position = "rev";
        }

        for (let i = 0; i < surname.length; i++) {

            const letter = surname[i];

            const span = document.createElement("span");
            span.textContent = letter;

            span.style.position = "absolute";
            span.style.fontFamily = font;
            span.style.color = color;
            span.style.fontSize = fontSize + "px";

            let x, y;

            if (position === "seq") {

                x = (i + 1) * 15;
                y = (i + 1) * 15;

            } else if (position === "rand") {

                x = Math.floor(Math.random() * 300);
                y = Math.floor(Math.random() * 100);

            } else if (position === "rev") {

                let reverseIndex = surname.length - i;

                x = reverseIndex * 15;
                y = reverseIndex * 15;
            }

            span.style.left = x + "px";
            span.style.top = y + "px";

            output.appendChild(span);
        }

    });

}