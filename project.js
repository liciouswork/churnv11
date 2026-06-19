document.getElementById("userForm").addEventListener("submit", function(event) {
    event.preventDefault(); // Prevents form submission for testing
  
    const gender = document.getElementById("gender").value;
    const seniorCitizen = document.getElementById("seniorCitizen").value;
    const tenure = document.getElementById("tenure").value;
    const monthlyCharges = document.getElementById("monthlyCharges").value;
    const internetService = document.getElementById("internetService").value;
    const contract = document.getElementById("contract").value;
    const paymentMethod = document.getElementById("paymentMethod").value;
  
    console.log("Form Submitted with values:");
    console.log("Gender:", gender);
    console.log("Senior Citizen:", seniorCitizen);
    console.log("Tenure:", tenure);
    console.log("Monthly Charges:", monthlyCharges);
    console.log("Internet Service:", internetService);
    console.log("Contract:", contract);
    console.log("Payment Method:", paymentMethod);
  
    alert("Form Submitted Successfully!");
  });