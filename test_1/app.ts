interface GachaItem {
    id: number;
    name: string;
    rarity: "通常" | "ハイライト" | "ショータイム" | "エピック" | "ビックタイム";
    image: string;
}

const gachapool: GachaItem[] = [
    { id: 1, name: "メッシ", rarity: "ビックタイム", image: ""},
    { id: 2, name: "ヤマル", rarity: "ショータイム", image: "images/yamal.jpg"},
    { id: 3, name: "カカ", rarity: "エピック", image: ""},
    { id: 4, name: "ペドリ", rarity: "ハイライト", image: ""},
    { id: 5, name: "アントニ", rarity: "通常", image: ""},
    { id: 6, name: "ハーランド", rarity: "ショータイム", image: ""},
];

let inventory: GachaItem[] = [];

function drawGach(): void {
    const card = document.getElementById("gachaCard");
    const cardFront = document.getElementById("cardFront");
    const cardRarity = document.getElementById("cardRarity");
    const cardName = document.getElementById("cardName");

    card?.classList.remove("is-flipped");

    const randomIndex = Math.floor(Math.random() * gachapool.length);
    const result = gachapool[randomIndex];

    setTimeout(() => {
        if (cardRarity && cardName && cardFront) {
            cardRarity.textContent = result.rarity;
            cardName.textContent = result.name;
            cardFront.setAttribute("data-rarity", result.rarity);

            cardFront.style.backgroundImage = `linear-gradient(to top, rgba(0, 0, 0, 0.9) 15%, rgba(0, 0, 0, 0.1) 60%), url('${result.image}')`;
        }
        card?.classList.add("is-flipped");
    }, 300);
}

document.getElementById("drawBtn")?.addEventListener("click", drawGach);

const hamburger = document.getElementById('js-hamburger');
const nav = document.getElementById('js-nav');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('is-active');
  nav.classList.toggle('is-active');
});