//^ ===========================< Html Elements >=========================
const featuredLaunchElement = document.querySelector("#featured-launch");
const launchesSection = document.querySelector("#launches");
const todayInSpaceSection = document.querySelector("#today-in-space");
const planetsSection = document.querySelector("#planets");
const todayInSpaceBtn = document.querySelector("nav a:first-child");
const launchesBtn = document.querySelector("nav a:nth-child(2)");
const plantesBtn = document.querySelector("nav a:nth-child(3)");
const launchesGrid = document.querySelector("#launches-grid");
const apodExplanation = document.querySelector("#apod-explanation");
const apodTitle = document.querySelector("#apod-title");
const apodDateDetail = document.querySelector("#apod-date-detail");
const apodDateInfo = document.querySelector("#apod-date-info");
const planetsGrid = document.querySelector("#planets-grid");
const planetCard = Array.from(document.querySelectorAll(".planet-card"));
const planetDetailImage = document.querySelector("#planet-detail-image");
const planetDetailName = document.querySelector("#planet-detail-name");
const planetDetailDescription = document.querySelector(
  "#planet-detail-description",
);
const planetDistance = document.querySelector("#planet-distance");
const planetRadius = document.querySelector("#planet-radius");
const planetMass = document.querySelector("#planet-mass");
const planetDensity = document.querySelector("#planet-density");
const planetOrbitalPeriod = document.querySelector("#planet-orbital-period");
const planetRotation = document.querySelector("#planet-rotation");
const planetMoons = document.querySelector("#planet-moons");
const planetGravity = document.querySelector("#planet-gravity");
const planetDiscoverer = document.querySelector("#planet-discoverer");
const planetDiscoveryDate = document.querySelector("#planet-discovery-date");
const planetBodyType = document.querySelector("#planet-body-type");
const planetVolume = document.querySelector("#planet-volume");
const planetFacts = Array.from(document.querySelectorAll("#planet-facts span"));
const planetPerihelion = document.querySelector("#planet-perihelion");
const planetAphelion = document.querySelector("#planet-aphelion");
const planetEccentricity = document.querySelector("#planet-eccentricity");
const planetInclination = document.querySelector("#planet-inclination");
const planetAxialTilt = document.querySelector("#planet-axial-tilt");
const planetTemp = document.querySelector("#planet-temp");
const planetEscape = document.querySelector("#planet-escape");

//* ===========================< Variabesl >=========================

const APIKEY = "DvgP9mXxinB01j6DtlUdSTS2i6qwg7cNBgq3PnmQ"; //route

// !==========================<  Functions >===========================
// ============ section 1 =================
(async function getSpaceImg() {
  var response = await fetch(
    `https://api.nasa.gov/planetary/apod?api_key=${APIKEY}`,
  );
  var data = await response.json();

  document.querySelector("#apod-image").setAttribute("src", data.url);
  apodExplanation.innerHTML = data.explanation;
  apodTitle.innerHTML = data.title;
  apodDateDetail.innerText = data.date;
  apodDateInfo.innerText = data.date;
  document.querySelector("#apod-media-type").innerHtml = data.media_type;
})();
//  ============== section 2 ========================

(async function spaceDevs() {
  var response = await fetch(
    `https://lldev.thespacedevs.com/2.3.0/launches/upcoming/?limit=10`,
  );
  var data = await response.json();
  const arr = data.results;
  getLaunchCard(arr);
  getFeaturedLaunch(arr);
})();

function getFeaturedLaunch(featruedCard) {
  let launchDate = new Date(featruedCard[0].net);
  let date = launchDate.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
  let time = launchDate.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "UTC",
  });
  let diffTime = Math.ceil(
    (new Date(featruedCard[0].net) - new Date()) / (1000 * 24 * 60 * 60),
  );

  featuredLaunchElement.innerHTML = `
    <div
              class="relative bg-slate-800/30 border border-slate-700 rounded-3xl overflow-hidden group hover:border-blue-500/50 transition-all"
            >
              <div
                class="absolute inset-0 bg-linear-to-r from-blue-500/10 via-purple-500/10 to-pink-500/10 opacity-0 group-hover:opacity-100 transition-opacity"
              ></div>
              <div class="relative grid grid-cols-1 lg:grid-cols-2 gap-6 p-8">
                <div class="flex flex-col justify-between">
                  <div>
                    <div class="flex items-center gap-3 mb-4">
                      <span
                        class="px-4 py-1.5 bg-blue-500/20 text-blue-400 rounded-full text-sm font-semibold flex items-center gap-2"
                      >
                        <i class="fas fa-star"></i>
                        Featured Launch
                      </span>
                      <span
                        class="px-4 py-1.5 bg-green-500/20 text-green-400 rounded-full text-sm font-semibold"
                      >
                      ${featruedCard[0].status.abbrev}
                      </span>
                    </div>
                    <h3 class="text-3xl font-bold mb-3 leading-tight">
                      ${featruedCard[0].name}
                    </h3>
                    <div
                      class="flex flex-col xl:flex-row xl:items-center gap-4 mb-6 text-slate-400"
                    >
                      <div class="flex items-center gap-2">
                        <i class="fas fa-building"></i>
                        <span>${featruedCard[0].launch_service_provider.name}</span>
                      </div>
                      <div class="flex items-center gap-2">
                        <i class="fas fa-rocket"></i>
                        <span>${featruedCard[0].rocket.configuration.name}</span>
                      </div>
                    </div>
                    <div
                      class="inline-flex items-center gap-3 px-6 py-3 bg-linear-to-r from-blue-500/20 to-purple-500/20 rounded-xl mb-6"
                    >
                      <i class="fas fa-clock text-2xl text-blue-400"></i>
                      <div>
                        <p class="text-2xl font-bold text-blue-400">${diffTime}</p>
                        <p class="text-xs text-slate-400">Days Until Launch</p>
                      </div>
                    </div>
                    <div class="grid xl:grid-cols-2 gap-4 mb-6">
                      <div class="bg-slate-900/50 rounded-xl p-4">
                        <p
                          class="text-xs text-slate-400 mb-1 flex items-center gap-2"
                        >
                          <i class="fas fa-calendar"></i>
                          ${date}
                        </p>
                        <p class="font-semibold">March 14, 2024</p>
                      </div>
                      <div class="bg-slate-900/50 rounded-xl p-4">
                        <p
                          class="text-xs text-slate-400 mb-1 flex items-center gap-2"
                        >
                          <i class="fas fa-clock"></i>
                         ${time} UTC
                        </p>
                        <p class="font-semibold">12:00 PM UTC</p>
                      </div>
                      <div class="bg-slate-900/50 rounded-xl p-4">
                        <p
                          class="text-xs text-slate-400 mb-1 flex items-center gap-2"
                        >
                          <i class="fas fa-map-marker-alt"></i>
                          Location
                        </p>
                        <p class="font-semibold text-sm">${featruedCard[0].pad.location.name}</p>
                      </div>
                      <div class="bg-slate-900/50 rounded-xl p-4">
                        <p
                          class="text-xs text-slate-400 mb-1 flex items-center gap-2"
                        >
                          <i class="fas fa-globe"></i>
                          Country
                        </p>
                        <p class="font-semibold">${featruedCard[0].pad.country.name}</p>
                      </div>
                    </div>
                    <p class="text-slate-300 leading-relaxed mb-6">
                    ${featruedCard[0].mission.description}
                    </p>
                  </div>
                  <div class="flex flex-col md:flex-row gap-3">
                    <button
                      class="flex-1 self-start md:self-center px-6 py-3 bg-blue-500 rounded-xl hover:bg-blue-600 transition-colors font-semibold flex items-center justify-center gap-2"
                    >
                      <i class="fas fa-info-circle"></i>
                      View Full Details
                    </button>
                    <div class="icons self-end md:self-center">
                      <button
                        class="px-4 py-3 bg-slate-700 rounded-xl hover:bg-slate-600 transition-colors"
                      >
                        <i class="far fa-heart"></i>
                      </button>
                      <button
                        class="px-4 py-3 bg-slate-700 rounded-xl hover:bg-slate-600 transition-colors"
                      >
                        <i class="fas fa-bell"></i>
                      </button>
                    </div>
                  </div>
                </div>
                <div class="relative">
                  <div
                    class="relative h-full min-h-[400px] rounded-2xl overflow-hidden bg-slate-900/50"
                  >
                    <!-- Placeholder image/icon since we can't load external images reliably without correct URLs -->
                    <div
                      class="flex items-center justify-center h-full min-h-[400px] bg-slate-800"
                    >
                      <i class="fas fa-rocket text-9xl text-slate-700/50"></i>
                    </div>
                    <div
                      class="absolute inset-0 bg-linear-to-t from-slate-900 via-transparent to-transparent"
                    ><img src="${featruedCard[0].image.image_url}" class="w-full h-full object-cover"  alt="">
                  </div>
                  </div>
                </div>
              </div>
            </div>
  `;
}
function getLaunchCard(arr) {
  let cartona = "";

  for (let i = 1; i < arr.length; i++) {
    let launchDate = new Date(arr[i].net);
    let date = launchDate.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
    let time = launchDate.toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      timeZone: "UTC",
    });
    `
`;

    cartona += `
     <div
              class="bg-slate-800/50 border border-slate-700 rounded-2xl overflow-hidden hover:border-blue-500/30 transition-all group cursor-pointer"
            >
              <div
                class="relative h-48 bg-slate-900/50 flex items-center justify-center"
              >
              ${
                arr[i].image
                  ? `
                
                <img src="${arr[i].image?.image_url}"
                 class="w-full h-full object-cover"
                                 onerror=this.remove(); this.parentElement.innerHTML +='<i class="fas fa-solid fa-rocket text-5xl text-slate-700"></i>'

                  alt="">
                `
                  : `
                 <i class="fas fa-solid fa-rocket text-5xl text-slate-700"></i>

                  `
              }
                <div class="absolute top-3 right-3">
                  <span
                    class="px-3 py-1 bg-green-500/90 text-white backdrop-blur-sm rounded-full text-xs font-semibold"
                  >
                   ${arr[i].status.abbrev}
                  </span>
                </div>
              </div>
              <div class="p-5">
                <div class="mb-3">
                  <h4
                    class="font-bold text-lg mb-2 line-clamp-2 group-hover:text-blue-400 transition-colors"
                  >
                    ${arr[i].name}
                  </h4>
                  <p class="text-sm text-slate-400 flex items-center gap-2">
                    <i class="fas fa-building text-xs"></i>
                    ${arr[i].launch_service_provider.name}
                  </p>
                </div>
                <div class="space-y-2 mb-4">
                  <div class="flex items-center gap-2 text-sm">
                    <i class="fas fa-calendar text-slate-500 w-4"></i>
                    <span class="text-slate-300">${date}</span>
                  </div>
                  <div class="flex items-center gap-2 text-sm">
                    <i class="fas fa-clock text-slate-500 w-4"></i>
                    <span class="text-slate-300">${time} UTC</span>
                  </div>
                  <div class="flex items-center gap-2 text-sm">
                    <i class="fas fa-rocket text-slate-500 w-4"></i>
                    <span class="text-slate-300">${arr[i].rocket.configuration.name}</span>
                  </div>
                  <div class="flex items-center gap-2 text-sm">
                    <i class="fas fa-map-marker-alt text-slate-500 w-4"></i>
                    <span class="text-slate-300 line-clamp-1">${arr[i].pad.location.name}</span>
                  </div>
                </div>
                <div
                  class="flex items-center gap-2 pt-4 border-t border-slate-700"
                >
                  <button
                    class="flex-1 px-4 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors text-sm font-semibold"
                  >
                    Details
                  </button>
                  <button
                    class="px-3 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors"
                  >
                    <i class="far fa-heart"></i>
                  </button>
                </div>
              </div>
            </div>
    `;
  }
  launchesGrid.innerHTML = cartona;
}
// ================ section 3 ========================

async function getPlanetsData() {
  let response = await fetch(
    "https://solar-system-opendata-proxy.vercel.app/api/planets",
  );
  let data = await response.json();
  return data.bodies;
}

function displayPlanetData(planet) {
  planetDetailImage.src = planet.image;
  planetDetailName.innerHTML = planet.englishName;
  planetDetailDescription.innerHTML = planet.description;
  planetDistance.innerHTML = `${(planet.semimajorAxis / 1e6).toFixed(2)} M Km`;
  planetRadius.innerHTML = `${planet.meanRadius.toFixed(1)} Km`;
  planetMass.innerHTML = `${planet.mass.massValue.toFixed(2)} x ${planet.mass.massExponent} Km`;
  planetDensity.innerHTML = `${planet.density} g/cm³`;
  planetOrbitalPeriod.innerHTML = `${planet.sideralOrbit} days`;
  planetRotation.innerHTML = `${planet.sideralRotation} Hours`;
  planetMoons.innerHTML = `${planet.moons ? planet.moons.length : 0} Moons`;
  planetGravity.innerHTML = `${planet.gravity.toFixed(2)} m/s²`;
  planetDiscoverer.innerHTML = planet.discoveredBy
    ? planet.discoveredBy
    : "unknown";
  planetDiscoveryDate.innerHTML = planet.discoveryDate
    ? planet.discoveryDate
    : "unknown";
  planetBodyType.innerHTML = planet.bodyType ? planet.bodyType : "unknown";
  planetVolume.innerHTML = `${planet.vol.volValue.toFixed(2)} x ${planet.vol.volExponent} Km`;
  planetPerihelion.innerHTML = `${(planet.perihelion / 1e6).toFixed(1)}M km`;

  planetAphelion.innerHTML = `${(planet.aphelion / 1e6).toFixed(1)} M km`;

  planetEccentricity.innerHTML = planet.eccentricity;

  planetInclination.innerHTML = `${planet.inclination}°`;

  planetAxialTilt.innerHTML = `${planet.axialTilt}°`;

  planetTemp.innerHTML = `${planet.avgTemp} K`;

  planetEscape.innerHTML = `${planet.escape.toLocaleString()} m/s`;
}
function getSpecifcPlanet(arrPlanets, searchId) {
  let specificPlanet = arrPlanets.find((element) => element.id == searchId);
  return specificPlanet;
}
// & =======================< Events >===========================
todayInSpaceBtn.addEventListener("click", function () {
  todayInSpaceSection.classList.remove("hidden");
  planetsSection.classList.add("hidden");
  launchesSection.classList.add("hidden");
  this.classList.add("bg-blue-500/10", "text-blue-400");
  this.classList.remove("text-slate-300", "hover:bg-slate-800");
  launchesBtn.classList.add("text-slate-300", "hover:bg-slate-800");
  launchesBtn.classList.remove("bg-blue-500/10", "text-blue-400");
  plantesBtn.classList.add("text-slate-300", "hover:bg-slate-800");
  plantesBtn.classList.remove("bg-blue-500/10", "text-blue-400");
});
launchesBtn.addEventListener("click", function () {
  todayInSpaceSection.classList.add("hidden");
  launchesSection.classList.remove("hidden");
  planetsSection.classList.add("hidden");
  this.classList.add("bg-blue-500/10", "text-blue-400");
  this.classList.remove("text-slate-300", "hover:bg-slate-800");
  plantesBtn.classList.add("text-slate-300", "hover:bg-slate-800");
  plantesBtn.classList.remove("bg-blue-500/10", "text-blue-400");
  todayInSpaceBtn.classList.add("text-slate-300", "hover:bg-slate-800");
  todayInSpaceBtn.classList.remove("bg-blue-500/10", "text-blue-400");
});
plantesBtn.addEventListener("click", function (e) {
  todayInSpaceSection.classList.add("hidden");
  launchesSection.classList.add("hidden");
  planetsSection.classList.remove("hidden");
  this.classList.add("bg-blue-500/10", "text-blue-400");
  this.classList.remove("text-slate-300", "hover:bg-slate-800");
  launchesBtn.classList.add("text-slate-300", "hover:bg-slate-800");
  launchesBtn.classList.remove("bg-blue-500/10", "text-blue-400");
  todayInSpaceBtn.classList.add("text-slate-300", "hover:bg-slate-800");
  todayInSpaceBtn.classList.remove("bg-blue-500/10", "text-blue-400");
});
planetCard.forEach((element) => {
  element.addEventListener("click", async function () {
    let PlanetId = element.getAttribute("data-planet-id");

    let targetPlanet = getSpecifcPlanet(await getPlanetsData(), PlanetId);

    displayPlanetData(targetPlanet);
  });
});
//
