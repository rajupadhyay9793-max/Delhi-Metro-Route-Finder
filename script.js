const metroStation = [
    "Rithla",
    "Rohini West",
    "Neta ji subhash place",
    "Keshav Puran",
    "Shashtri nagar",
    "Kashmere gate",
    "Chandni chowk",
    "New Delhi",
    "Rajiv chowk",
    "Patel chowk",
    "Central secratariat",
    "Udyog Bhawan",
    "Lok kalyan marg",
    "Aiims",
    "Green park",
    "Hauz khas",
    "Malvia nagar",
    "Saket",
    "Qutub minar",
    "Chattarpur",
    "Sultanpur",
    "Ghitroni",
    "Arjan garh",
    "Guru droncharaya",
    "Sikendarpur",
    "Mg road",
    "IFFCO chowk",
    "Huda city centre"
];

const SourceSelect = document.getElementById("source");
const DestinationSelect = document.getElementById("destination");
const output = document.getElementById("output");

metroStation.forEach((station) => {
    SourceSelect.innerHTML += `<option value="${station}">${station}</option>`;
    DestinationSelect.innerHTML += `<option value="${station}">${station}</option>`;
});

function findRoute() {
    const source = SourceSelect.value;
    const destination = DestinationSelect.value;

    if (source === "" || destination === "") {
        alert("Please select both stations");
        return;
    }

    if (source === destination) {
        alert("Source and destination cannot be the same");
        return;
    }

    const sourceIndex = metroStation.indexOf(source);
    const destinationIndex = metroStation.indexOf(destination);

    if (sourceIndex === -1 || destinationIndex === -1) {
        alert("Invalid station selection");
        return;
    }

    const route = [];

    if (sourceIndex < destinationIndex) {
        for (let i = sourceIndex; i <= destinationIndex; i++) {
            route.push(metroStation[i]);
        }
    } else {
        for (let i = sourceIndex; i >= destinationIndex; i--) {
            route.push(metroStation[i]);
        }
    }

     let totalStation = route.length - 1;
  let fare;
  if (totalStation <= 5) {
    fare = 20;
  } else if (totalStation <= 10) {
    fare = 30;
  } else if (totalStation <= 15) {
    fare = 40;
  } else {
    fare = 50;
  }

  let totalTime = totalStation * 2;
  let totalTimeHour = Math.floor(totalTime / 60);
  let totalTimeMinute = Math.floor(totalTime % 60);

  output.innerHTML = `
  <div class="result-box">
      <h2>Route</h2>
      <table width="100%">
        <tr>
          <td>From : ${source}</td>
          <td>${totalTimeHour}h ${totalTimeMinute}m</td>
        </tr>
        <tr>
          <td>To : ${destination}</td>
          <td>Fare: ${fare}</td>
        </tr>
      </table>
      <div class="route">
        ${route
          .map(
            (station, index) =>
              `
        <div class="station">${station}</div>
        ${
          index < route.length - 1
            ? `
        <div class="arrow">⬇</div>
        `
            : ""
        } `
          )
          .join("")}
      </div>
    </div>
    </div>
`;

    
}