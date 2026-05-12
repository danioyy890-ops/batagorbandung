function login() {
    let u = document.getElementById("user").value;
    let p = document.getElementById("pass").value;

    // Password yang bisa kamu atur
    let passwordBenar = "smkn1malang";

    if (p === passwordBenar) {
        window.location.href = "dasboard.html";
    } else {
        alert("Password salah!");
    }
}
