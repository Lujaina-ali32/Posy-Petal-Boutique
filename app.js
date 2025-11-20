const scrollTopBtn = document.getElementById('scrollTopBtn');
window.addEventListener('scroll', () => {
    scrollTopBtn.style.display = window.scrollY > 300 ? 'block' : 'none';
});
scrollTopBtn.addEventListener('click', () =>
    window.scrollTo({ top: 0, behavior: 'smooth' })
);

const emailInput = document.getElementById('emailInput');
const subscribeBtn = document.getElementById('subscribeBtn');
const subscribeMsg = document.getElementById('subscribeMsg');

emailInput.addEventListener('input', () => {
    subscribeBtn.disabled = !emailInput.checkValidity();
});

document.getElementById('subscribeForm').addEventListener('submit', e => {
    e.preventDefault();
    subscribeMsg.textContent = "Thanks for subscribing!";
    emailInput.value = '';
    subscribeBtn.disabled = true;
});


const products = [
    { name: "Peony Spring Bouquet", price: "$45", img: "https://i.pinimg.com/1200x/25/47/89/254789cb2f96fbcd2555acbae812cf99.jpg" },
    { name: "Tulip Mix", price: "$35", img: "https://i.pinimg.com/1200x/d2/38/fc/d238fc731e6e5c2becda5f9c8cbf06a0.jpg" },
    { name: "Rose & Lily Bouquet", price: "$50", img: "https://i.pinimg.com/1200x/df/bc/fd/dfbcfd369b9634600f51dc0c40e5d23f.jpg" },
    { name: "Lavender & Daisy Bouquet", price: "$48", img: "https://i.pinimg.com/1200x/6d/19/ad/6d19ad50074f3eaf2887e16c0f53f86a.jpg" },
    { name: "Romantic Red Roses", price: "$55", img: "https://i.pinimg.com/736x/bf/fa/92/bffa92e6ee0f31c8c1eae8fee6821711.jpg" },
    { name: "Mixed Spring Bouquet", price: "$45", img: "https://i.pinimg.com/736x/41/8c/b6/418cb687fe1dc402be60073f2bda0d24.jpg" },
    { name: "Peach Rose Delight", price: "$50", img: "https://i.pinimg.com/736x/93/70/e3/9370e3f359041ff4e3ae470e15e8a4cd.jpg" },
    { name: "Sunflower & Daisy Mix", price: "$42", img: "https://i.pinimg.com/736x/4a/40/4f/4a404ff246993e6cecaf8619ee16d6b9.jpg" },
    { name: "White Lily Bouquet", price: "$48", img: "https://i.pinimg.com/736x/4f/e2/2d/4fe22d052a2bd278ba2509c67a8a3ce5.jpg" },
    { name: "Spring Blossom Mix", price: "$46", img: "https://i.pinimg.com/736x/ed/42/74/ed427444b339f6ba621189d1484a8a53.jpg" },
    { name: "Lavender & Rose Bouquet", price: "$50", img: "https://i.pinimg.com/1200x/f2/50/a9/f250a9f82cfc43ae7cde04448f139c77.jpg" },
    { name: "Pink Tulip Delight", price: "$40", img: "https://i.pinimg.com/736x/84/8d/00/848d000a3684370676e42e750c62acd5.jpg" }
];


const grid = document.getElementById('productGrid');

products.forEach(p => {
    const card = document.createElement('div');
    card.className = "bg-white p-6 rounded-2xl shadow-xl hover:scale-105 transform transition duration-500";
    card.innerHTML = `
        <img src="${p.img}" alt="${p.name}" class="rounded-xl mb-4 w-full h-48 object-cover" />
        <h4 class="text-purple-800 font-semibold mb-2">${p.name}</h4>
        <p class="text-purple-600 font-semibold">${p.price}</p>
        <button class="mt-4 bg-purple-700 text-white px-4 py-2 rounded-full hover:bg-purple-900 focus:outline-none">Add to Cart</button>
    `;
    grid.appendChild(card);
});

const contactForm = document.querySelector("#contact form");

contactForm.addEventListener("submit", (e) => {
    e.preventDefault(); 
    
    Swal.fire({
        title: 'Success!',
        text: 'Message sent successfully!',
        icon: 'success',
        confirmButtonText: 'OK',
        timer: 3000,
        timerProgressBar: true
    });

    contactForm.reset(); 
});
