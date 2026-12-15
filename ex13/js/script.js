function updateClock() {
    const now = new Date();
    const hours = now.getHours();
    const minutes = now.getMinutes();
    const seconds = now.getSeconds();

    const hTens = Math.floor(hours / 10);
    const hUnits = hours % 10;

    const mTens = Math.floor(minutes / 10);
    const mUnits = minutes % 10;

    const sTens = Math.floor(seconds / 10);
    const sUnits = seconds % 10;

    document.getElementById('h-tens').src = `images/0${hTens}.gif`;
    document.getElementById('h-units').src = `images/0${hUnits}.gif`;

    document.getElementById('m-tens').src = `images/0${mTens}.gif`;
    document.getElementById('m-units').src = `images/0${mUnits}.gif`;

    document.getElementById('s-tens').src = `images/0${sTens}.gif`;
    document.getElementById('s-units').src = `images/0${sUnits}.gif`;

    const colon1 = document.getElementById('colon1');
    const colon2 = document.getElementById('colon2');
    if (seconds % 2 === 0) {
        colon1.classList.remove('blink-off');
        colon2.classList.remove('blink-off');
    } else {
        colon1.classList.add('blink-off');
        colon2.classList.add('blink-off');
    }

    updateGreeting(hours);
}

function updateGreeting(hours) {
    const greetingEl = document.getElementById('greeting');
    let text = "Chào buổi sáng";

    if (hours >= 5 && hours < 11) {
        text = "Chào buổi sáng";
    } else if (hours >= 11 && hours < 14) {
        text = "Chào buổi trưa";
    } else if (hours >= 14 && hours < 18) {
        text = "Chào buổi chiều";
    } else if (hours >= 18 && hours < 22) {
        text = "Chào buổi tối";
    } else {
        text = "Chúc ngủ ngon";
    }

    if (greetingEl.textContent !== text) {
        greetingEl.textContent = text;
    }
}

document.addEventListener('DOMContentLoaded', () => {
    updateClock();
    setInterval(updateClock, 1000);
});