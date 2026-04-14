let dailyRate = 0;
let daysWorked = 0;

// Function to calculate gross salary
function calculateSalary(dailyRate, daysWorked) {
    return dailyRate * daysWorked;
}
//event for button click
document.getElementById("calculateBtn").addEventListener("click", function() {
    let employeeName = document.getElementById("employeeName").value || "Not Provided";
    let dailyRate = parseFloat(document.getElementById("dailyRate").value) || 0;
    let daysWorked = parseFloat(document.getElementById("daysWorked").value) || 0;
    let grossSalary = calculateSalary(dailyRate, daysWorked);
    // display results
    let output = "Employee: " + employeeName + "<br>" +
                 "Daily Rate: " + dailyRate.toFixed(2) + "<br>" +
                 "Days Worked: " + daysWorked + "<br>" +
                 "Gross Salary: " + grossSalary.toFixed(2);
    
    document.getElementById("result").innerHTML = output;
});