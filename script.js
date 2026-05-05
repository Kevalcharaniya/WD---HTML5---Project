document.getElementById("myForm").addEventListener("submit", function(e) {

    e.preventDefault(); // form submit rokne ke liye

    let fname = document.getElementById("fname").value;
    let mobile = document.getElementById("mobile").value;

    // name validation (only letters, 3-6 length)
    let namePattern = /^[A-Za-z]{3,6}$/;

    if (!namePattern.test(fname)) {
        alert("Name must be 3-6 alphabets only");
        return;
    }

    // mobile validation (10 digits)
    let mobilePattern = /^[0-9]{10}$/;

    if (!mobilePattern.test(mobile)) {
        alert("Mobile must be exactly 10 digits");
        return;
    }

    // empty check
    if (fname === "" || mobile === "") {
        alert("Fields cannot be empty");
        return;
    }

    // console output
    console.log("Form Submitted Successfully");
    console.log("Name:", fname);
    console.log("Mobile:", mobile);

    alert("Form Submitted Successfully");
});