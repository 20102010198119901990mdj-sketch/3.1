let count = prompt("Сколько квадратов вам нужно");

if (isNaN(count) || count.trim() === "") {
    alert("Это не цифры, пишите только цифрф");
} else {
    count = Number(count);

    if (count <= 0) {
        alert("Напишите число не больше 15и");
    } else {
        if (count > 15) {
            count = 15;
        }

        let container = document.getElementById("container");

        for (let i = 0; i < count; i++) {
            let square = document.createElement("div");
            square.classList.add("square");

            square.style.backgroundColor =
                `rgb(${Math.floor(Math.random() * 256)},
                     ${Math.floor(Math.random() * 256)},
                     ${Math.floor(Math.random() * 256)})`;

            container.appendChild(square);
        }
    }
}