function bookAppointment(){

    let name =
        document.getElementById("name").value;

    let date =
        document.getElementById("date").value;

    if(name=="" || date==""){

        alert("Please fill all fields");

        return;
    }

    document.getElementById("message").innerHTML=

    "Appointment booked for "
    + name +
    " on " +
    date;
    document.getElementById("result").innerHTML =
"✅ Appointment Confirmed! <br>" +
"Hello " + name + ",<br>" +
"Your appointment at <b>" + selectedSalon + "</b> has been booked.<br>" +
"📅 Date: " + date;
}