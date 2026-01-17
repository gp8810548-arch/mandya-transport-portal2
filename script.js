// Banner auto rotation
let banners = [
  "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957",
  "https://images.unsplash.com/photo-1570129477492-45c003edd2be",
  "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7"
];

let index = 0;
function rotateBanner() {
  document.getElementById("bannerImg").src = banners[index];
  index = (index + 1) % banners.length;
}
setInterval(rotateBanner, 4000);

// Bus route data
const routes = [
  { no:"M1", area:"Bus Stand – College – Market", peak:"10 min", off:"25 min" },
  { no:"M2", area:"Railway Station – Hospital", peak:"12 min", off:"30 min" },
  { no:"M3", area:"Tourist Places – KRS", peak:"15 min", off:"40 min" },
  { no:"M4", area:"Industrial Area – City Center", peak:"20 min", off:"45 min" },
  { no:"M5", area:"Residential Zones Loop", peak:"18 min", off:"35 min" }
];

function loadRoutes(filter="") {
  const table = document.getElementById("routeTable");
  table.innerHTML = "";
  routes.filter(r => r.area.toLowerCase().includes(filter.toLowerCase()))
    .forEach(r => {
      table.innerHTML += `
      <tr>
        <td>${r.no}</td>
        <td>${r.area}</td>
        <td>${r.peak}</td>
        <td>${r.off}</td>
      </tr>`;
    });
}