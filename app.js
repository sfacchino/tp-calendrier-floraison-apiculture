const btnsearch = document.querySelector("#btnSearch");
const content = document.querySelector("#mon-conteneur");
const API_URL = "http://10.69.4.8:3001/v1/flowers";

const mois2 = [
	"janvier",
	"fevrier",
	"mars",
	"avril",
	"mai",
	"juin",
	"juillet",
	"aout",
	"septembre",
	"octobre",
	"novembre",
	"decembre",
];

document.addEventListener("DOMContentLoaded", () => {});

btnsearch.addEventListener("click", (e) => {
	e.preventDefault();
	name1();
});
async function name1() {
	const response = await fetch(API_URL);
	const data = await response.json();
	console.log(data);
	content.innerHTML = "";
	for (let i = 0; i < data.length; i++) {
		console.log(true);

		const newdiv = document.createElement("div");
		newdiv.classList.add("divclass");

		const newdiv2 = document.createElement("div");
		newdiv2.classList.add("divclass2");

		const img = document.createElement("img");
		img.setAttribute("src", data[i].image);

		const star = document.createElement("img");

		if (data[i].melliferous == 2) {
			star.setAttribute("src", "./assets/Group.png");
		} else if (data[i].melliferous == 3) {
			star.setAttribute("src", "./assets/3star.png");
		} else if (data[i].melliferous == 1) {
			star.setAttribute("src", "./assets/starw.png");
			star.classList.add("starw");
		}

		const newp = document.createElement("p");
		newp.textContent = data[i].name;

		const desc = document.createElement("p");
		desc.textContent = data[i].description;

		const floraisondiv = document.createElement("div");
		const floraison = document.createElement("p");
		floraison.textContent = "Floraison";

		const mois = document.createElement("p");
		mois.textContent =
			mois2[data[i].startBloom - 1] + " - " + mois2[data[i].endBloom - 1];

		newdiv.append(img, newdiv2);
		floraisondiv.append(floraison, mois);

		newdiv2.append(star, newp, floraisondiv, desc);
		content.appendChild(newdiv);
	}
}
