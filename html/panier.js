const cartItems = [
    { id: 1, name: "Semence de Mais", price: 525.00, quantity: 1, image: 'img1.png' },
    { id: 2, name: "Oranges", price: 25.00, quantity: 1 , image: 'img2.png'},
    { id: 3, name: "Houe simple", price: 20.00, quantity: 1, image: 'img3.png' }
];

function afficher_elts_panier() {
    const cartItemsContainer = document.getElementById("cart-items");
    cartItemsContainer.innerHTML = "";
    let totalPrice = 0;

    cartItems.forEach(item => {
        const row = document.createElement("tr");

        row.innerHTML = `
            <td><img src="cart/${item.image}" ></td>
            <td>${item.name}</td>
            <td>${item.price.toFixed(2)} FCFA</td>
            <td>
               <div class="add" >
                <button onclick="ajouter(${item.id})">+</button>
                <span> ${item.quantity} </span>
                <button onclick="dimunuer(${item.id})">-</button>
               </div>
            </td>
            <td>${(item.price * item.quantity).toFixed(2)} FCFA</td>
            <td>
                
                <button onclick="supprimer(${item.id})">Retirer</button>
            </td>
        `;

        cartItemsContainer.appendChild(row);
        totalPrice += item.price * item.quantity;
    });

    document.getElementById("total-price").textContent = totalPrice.toFixed(2);
}

function ajouter(id) {
    const item = cartItems.find(item => item.id === id);
    if (item) {
        item.quantity++;
        afficher_elts_panier();
    }
}

function dimunuer(id) {
    const item = cartItems.find(item => item.id === id);
    if (item && item.quantity > 1) {
        item.quantity--;
        afficher_elts_panier();
    }
}

function supprimer(id) {
    const itemIndex = cartItems.findIndex(item => item.id === id);
    if (itemIndex !== -1) {
        cartItems.splice(itemIndex, 1);
        afficher_elts_panier();
    }
}


afficher_elts_panier();
