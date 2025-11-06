document.getElementById("tilld").addEventListener("click",function(){
    const tilld=new Date().toISOString().split("T")[0];
    document.getElementById("date1").value=tilld;
})
window.addEventListener("DOMContentLoaded", function () {
    const today = new Date().toISOString().split("T")[0];
    document.getElementById("date").setAttribute("max", today);
    document.getElementById("date1").setAttribute("max", today);
    
});
function calci() {
    const startDate = new Date(document.getElementById("date").value);
    const endDate = new Date(document.getElementById("date1").value);
  if (!startDate || !endDate || isNaN(startDate.getTime()) || isNaN(endDate.getTime())) {
    alert("Enter valid dates.");
    return;
}


let today = new Date();
if (startDate > today || endDate > today) {
    alert("Future date not allowed");
    return;
}

    let fromDate = startDate;
    let toDate = endDate;
    if (startDate > endDate) {
        fromDate = endDate;
        toDate = startDate;
    }

    let yearDiff = toDate.getFullYear() - fromDate.getFullYear();
    let monthDiff = toDate.getMonth() - fromDate.getMonth();
    let dayDiff = toDate.getDate() - fromDate.getDate(); 
    if (dayDiff < 0) {
        monthDiff--;
        const prevMonth = new Date(toDate.getFullYear(), toDate.getMonth(), 0);
        dayDiff += prevMonth.getDate();
    }
    if (monthDiff < 0) {
        yearDiff--;
        monthDiff += 12;
    }


    document.getElementById("h").innerHTML = `
        <strong>AGE DIFFERENCE:</strong><br>
        Years: ${yearDiff}<br>
        Months: ${monthDiff}<br>
        Days: ${dayDiff}
    `;
}
  
document.getElementById("convertBtn").addEventListener("click", function () {
    let value =(document.getElementById("value1").value);
    let unit1 = document.getElementById("unit1").value;
    let unit2 = document.getElementById("unit2").value;

    if (isNaN(value)) {
        document.getElementById("value2").value = "Enter a valid number";
        return;
    }

    let temp;

    if (unit1 === "celsius" && unit2 === "kelvin") {
        temp = value + 273.15;
    } else if (unit1 === "celsius" && unit2 === "fahrenheit") {
        temp = (value * 9 / 5) + 32;
    } else if (unit1 === "fahrenheit" && unit2 === "kelvin") {
        temp = (value - 32) * 5 / 9 + 273.15;
    } else if (unit1 === "fahrenheit" && unit2 === "celsius") {
        temp = (value - 32) * 5 / 9;
    } else if (unit1 === "kelvin" && unit2 === "celsius") {
        temp = value - 273.15;
    } else if (unit1 === "kelvin" && unit2 === "fahrenheit") {
        temp = (value - 273.15) * 9 / 5 + 32;
    } else if (unit1 === unit2) {
        temp = value;
    } else {
        alert("Conversion is not possible");
        return;
    }

    document.getElementById("value2").value = temp.toFixed(2);
});
