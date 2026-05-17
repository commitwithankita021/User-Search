const users = [
    { name: "Amisha Rathore", pic: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=500", bio: "silent chaos in a loud world | not for everyone" },
    { name: "Kiara Mehta", pic: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=500", bio: "main character energy | coffee > everything" },
    { name: "Isha Oberoi", pic: "https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=500", bio: "walking through dreams in doc martens" },
    { name: "Ojin Oklawa", pic: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=500", bio: "too glam to give a damn | filter free soul" },
    { name: "Zoya Qureshi", pic: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=500", bio: "vintage souls & golden hour glows" },
    { name: "Rhea Malhotra", pic: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?q=80&w=500", bio: "city lights and denim jackets" },
    { name: "Sanya Verma", pic: "https://plus.unsplash.com/premium_photo-1724188383401-8364579c258a?q=80&w=774&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", bio: "poetry in motion | more than meets the eye" },
    { name: "Aavya Singh", pic: "https://images.unsplash.com/photo-1589571894960-20bbe2828d0a?q=80&w=772&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", bio: "making every moment count | sunshine state" },
    { name: "Myra Kapoor", pic: "https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?q=80&w=500", bio: "wild flower in a desert | staying grounded" }
];

const cardContainer = document.getElementById('cardContainer');
const inp = document.getElementById("inp");

function displayCards(usersList) {
    if (!cardContainer) return;
    
    cardContainer.innerHTML = "";

    if (usersList.length === 0) {
        cardContainer.innerHTML = `<p class="text-gray-500 col-span-3 text-center py-10">No users found.</p>`;
        return;
    }

    usersList.forEach((item) => {
        const card = document.createElement('div');
        card.className = 'card';

        const img = document.createElement('img');
        img.src = item.pic;
        img.className = 'bg-img';
        img.alt = item.name;

        const blurLayer = document.createElement('div');
        blurLayer.className = 'blurred-layer';
        blurLayer.style.backgroundImage = `url(${item.pic})`;

        const content = document.createElement('div');
        content.className = 'content';

        const name = document.createElement('h3');
        name.textContent = item.name;

        const bio = document.createElement('p');
        bio.textContent = item.bio;

        content.appendChild(name);
        content.appendChild(bio);
        card.appendChild(img);
        card.appendChild(blurLayer);
        card.appendChild(content);

        cardContainer.appendChild(card);
    });
}

// Initial Run
if (cardContainer && inp) {
    displayCards(users);

    inp.addEventListener("input", function () {
        const searchTerm = inp.value.toLowerCase().trim();
        const filteredUsers = users.filter((item) => {
            return item.name.toLowerCase().startsWith(searchTerm);
        });
        displayCards(filteredUsers);
    });
}