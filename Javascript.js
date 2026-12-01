
const occasion = document.querySelector("#occasion");
const button = document.querySelector("#outfitButton");
const result = document.querySelector("#result");

button.addEventListener("click", function() {

    let choice = occasion.value;

    if (choice === "casual") {
        result.textContent =
            "Try jeans, a graphic T-shirt, and sneakers!";

        outfitImages.innerHTML = `
            <img src="images/casual1.jpg" alt="Casual Outfit 1" width="200">
            <img src="images/casual2.jpg" alt="Casual Outfit 2" width="200">
            <img src="images/casual3.jpg" alt="Casual Outfit 3" width="200">
            <img src="images/casual4.jpg" alt="Casual Outfit 4" width="200">
            <img src="images/casual5.jpg" alt="Casual Outfit 5" width="200">
            <img src="images/casual6.jpg" alt="Casual Outfit 6" width="200">
        `;
    }
    else if (choice === "party") {
        result.textContent =
            "Try a stylish jacket or shirt, fitted pants, and boots or sneakers!";

        outfitImages.innerHTML = `
            <img src="images/party1.jpg" alt="Party Outfit 1" width="200">
            <img src="images/party2.jpg" alt="Party Outfit 2" width="200">
            <img src="images/party3.jpg" alt="Party Outfit 3" width="200">
            <img src="images/party4.jpg" alt="Party Outfit 4" width="200">
            <img src="images/party5.jpg" alt="Party Outfit 5" width="200">
            <img src="images/party6.jpg" alt="Party Outfit 6" width="200">
            <img src="images/party7.jpg" alt="Party Outfit 7" width="200">
        `;
    }
    else if (choice === "formal") {
        result.textContent =
            "Try a suit, dress shirt, and dress shoes!";

        outfitImages.innerHTML = `
            <img src="images/formal1.jpg" alt="Formal Outfit 1" width="200">
            <img src="images/formal2.jpg" alt="Formal Outfit 2" width="200">
            <img src="images/formal3.jpg" alt="Formal Outfit 3" width="200">
            <img src="images/formal4.jpg" alt="Formal Outfit 4" width="200">
            <img src="images/formal5.jpg" alt="Formal Outfit 5" width="200">
            <img src="images/formal6.jpg" alt="Formal Outfit 6" width="200">
        `;
    }
    else {
        result.textContent =
            "Please select an occasion first!";
    }

});
