var dbName = "SCHOOL-DB";
var relName = "STUDENT-TABLE";
var baseUrl = "http://api.login2explore.com:5577";

var recNo = null;

function resetForm() {
    $("#studentForm")[0].reset();

    $("#roll").prop("disabled", false).focus();

    $("#name,#class,#birth,#address,#enroll").prop("disabled", true);

    $("#saveBtn,#updateBtn,#resetBtn").prop("disabled", true);

    recNo = null;
}

function enableFields() {
    $("#name,#class,#birth,#address,#enroll").prop("disabled", false);
}

function validateForm() {
    if (
        $("#roll").val() === "" ||
        $("#name").val() === "" ||
        $("#class").val() === "" ||
        $("#birth").val() === "" ||
        $("#address").val() === "" ||
        $("#enroll").val() === ""
    ) {
        alert("All fields are required!");
        return false;
    }
    return true;
}

function checkRoll() {
    let roll = $("#roll").val();

    if (roll === "") {
        alert("Please enter Roll No");
        $("#roll").focus();
        return;
    }

    let req = createGET_BY_KEYRequest(
        connToken,
        dbName,
        relName,
        JSON.stringify({
            Roll_No: roll
        })
    );

    jQuery.ajaxSetup({ async: false });

    let result = executeCommandAtGivenBaseUrl(
        req,
        baseUrl,
        "/api/irl"
    );

    console.log("GET Result:", result);

    let data = typeof result === "string" ? JSON.parse(result) : result;

    // Record not found
    if (data.status == 400) {
        enableFields();

        $("#saveBtn").prop("disabled", false);
        $("#updateBtn").prop("disabled", true);
        $("#resetBtn").prop("disabled", false);

        $("#name").focus();
    }

    // Record found
    else if (data.status == 200) {
        recNo = data.rec_no;

        $("#name").val(data.data.Full_Name);
        $("#class").val(data.data.Class);
        $("#birth").val(data.data.Birth_Date);
        $("#address").val(data.data.Address);
        $("#enroll").val(data.data.Enrollment_Date);

        enableFields();

        $("#roll").prop("disabled", true);

        $("#saveBtn").prop("disabled", true);
        $("#updateBtn").prop("disabled", false);
        $("#resetBtn").prop("disabled", false);

        $("#name").focus();
    }
}

function saveData() {
    if (!validateForm()) return;

    let jsonStr = {
        Roll_No: $("#roll").val(),
        Full_Name: $("#name").val(),
        Class: $("#class").val(),
        Birth_Date: $("#birth").val(),
        Address: $("#address").val(),
        Enrollment_Date: $("#enroll").val()
    };

    let req = createPUTRequest(
        connToken,
        JSON.stringify(jsonStr),
        dbName,
        relName
    );

    let result = executeCommandAtGivenBaseUrl(
        req,
        baseUrl,
        "/api/iml"
    );

    console.log("Save Result:", result);

    alert("Data Saved Successfully");

    resetForm();
}

function updateData() {
    if (!validateForm()) return;

    if (recNo === null) {
        alert("Record number not found!");
        return;
    }

    let jsonStr = {
        Roll_No: $("#roll").val(),
        Full_Name: $("#name").val(),
        Class: $("#class").val(),
        Birth_Date: $("#birth").val(),
        Address: $("#address").val(),
        Enrollment_Date: $("#enroll").val()
    };

    let req = createUPDATERecordRequest(
        connToken,
        JSON.stringify(jsonStr),
        dbName,
        relName,
        recNo
    );

    console.log("Update Request:", req);

    let result = executeCommandAtGivenBaseUrl(
        req,
        baseUrl,
        "/api/iml"
    );

    console.log("Update Result:", result);

    alert("Data Updated Successfully");

    resetForm();
}