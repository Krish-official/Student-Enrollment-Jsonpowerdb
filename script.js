var dbName = "SCHOOL-DB";
var relName = "STUDENT-TABLE";
var baseUrl = "http://api.login2explore.com:5577";

function resetForm() {
    $("#studentForm")[0].reset();

    $("#roll").prop("disabled", false).focus();

    $("#name,#class,#birth,#address,#enroll").prop("disabled", true);

    $("#saveBtn,#updateBtn,#resetBtn").prop("disabled", true);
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

    let data = typeof result === "string" ? JSON.parse(result) : result;

    if (data.status === 400) {
        enableFields();

        $("#saveBtn").prop("disabled", false);
        $("#resetBtn").prop("disabled", false);

        $("#name").focus();
    } else {
        $("#name").val(data.data.record.Full_Name);
        $("#class").val(data.data.record.Class);
        $("#birth").val(data.data.record.Birth_Date);
        $("#address").val(data.data.record.Address);
        $("#enroll").val(data.data.record.Enrollment_Date);

        enableFields();

        $("#roll").prop("disabled", true);

        $("#updateBtn").prop("disabled", false);
        $("#resetBtn").prop("disabled", false);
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

    executeCommandAtGivenBaseUrl(
        req,
        baseUrl,
        "/api/iml"
    );

    alert("Data Saved Successfully");
    resetForm();
}

function updateData() {
    if (!validateForm()) return;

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
        relName
    );

    executeCommandAtGivenBaseUrl(
        req,
        baseUrl,
        "/api/iml"
    );

    alert("Data Updated Successfully");
    resetForm();
}