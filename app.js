const departureSelect = document.getElementById("departure");
const arrivalSelect = document.getElementById("arrival");
const travelDate = document.getElementById("travelDate");
const passengerSelect = document.getElementById("passengers");
const busList = document.getElementById("busList");
const resultCount = document.getElementById("resultCount");

const today = new Date();
const year = today.getFullYear();
const month = String(today.getMonth() + 1).padStart(2, "0");
const day = String(today.getDate()).padStart(2, "0");
travelDate.value = `${year}-${month}-${day}`;
travelDate.min = `${year}-${month}-${day}`;

document.getElementById("swapRoute").addEventListener("click", () => {
    const departure = departureSelect.value;
    departureSelect.value = arrivalSelect.value;
    arrivalSelect.value = departure;
});

document.getElementById("searchBus").addEventListener("click", () => {
    if (departureSelect.value === arrivalSelect.value) {
        alert("출발지와 도착지가 같습니다.");
        return;
    }

    const passengerCount = Number(passengerSelect.value);
    const buses = [
        { time: "07:00", company: "프리미엄고속", duration: "4시간 10분", seats: 18 },
        { time: "09:30", company: "금호고속", duration: "4시간 25분", seats: 12 },
        { time: "13:00", company: "중앙고속", duration: "4시간 20분", seats: 7 },
        { time: "18:40", company: "프리미엄고속", duration: "4시간 05분", seats: 3 }
    ].filter((bus) => bus.seats >= passengerCount);

    resultCount.textContent = `${buses.length}건`;

    if (buses.length === 0) {
        busList.innerHTML = '<div class="empty-state">선택한 인원으로 예약 가능한 버스가 없습니다.</div>';
        return;
    }

    busList.innerHTML = buses.map((bus) => `
        <article class="bus-card">
            <div>
                <div class="time">${bus.time}</div>
                <div class="company">${bus.company}</div>
            </div>
            <div>
                <div class="duration">${bus.duration}</div>
                <div class="seat">잔여 ${bus.seats}석</div>
            </div>
        </article>
    `).join("");
});
