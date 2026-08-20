const buttons = document.querySelectorAll(".color-btn");
const resetButton = document.getElementById("reset");

buttons.forEach((button) => {
    button.addEventListener("click", function() {
        document.body.style.backgroundColor = button.getAttribute("data-color")
    })
})

// reset background color
resetButton.addEventListener("click", function () {
    document.body.style.backgroundColor = "white";
})


function fetchData() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const success = Math.random() > 0.5;

            if (success) {
                resolve("Data Suucess");
            } else {
                reject("Failed");
            }
        }, 3000);
    });
}
async function loadData() {
    try {
        const response = await fetchData();
        console.log(response);
    } catch (error) {
        console.log(error);
    }
}
loadData();

fetchData()
    .then((data) => {
        console.log(data);
    })
    .catch((error) => {
        console.log(error);
    });