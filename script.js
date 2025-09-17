const clicked = (value) => {
    let element = Number(document.getElementById('result').value)
    if (value == "cTof") {

        result = (element * 9 / 5) + 32;
        output.innerText = `${element} °C = ${result.toFixed(2)} °F`;

    } else if (value == "fToc") {

        result = (element - 32) * 5 / 9;
        output.innerText = `${element} °F = ${result.toFixed(2)} °C`;

    }
    else if (value == "kmTom") {

       result = element * 1000;
        output.innerText = `${element} km = ${result.toFixed(2)} m`;

    }
    else if (value == "mTokm") {

       result = element / 1000;
        output.innerText = `${element} m = ${result.toFixed(2)} km`;

    }
    else if (value == "kgTog") {

        result = element * 1000;
        output.innerText = `${element} kg = ${result.toFixed(2)} g`;

    }
    else if (value == "gTokg") {

         result = element / 1000;
        output.innerText = `${element} kg = ${result.toFixed(2)} g`;

    } else {
        output.innerHTML = "Invalid Output"
    }
}
