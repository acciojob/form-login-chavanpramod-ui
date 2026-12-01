function getFormvalue() {
	const form = document.getElementById("form1") || document.forms["form1"];
	if (!form) return;

	const fname = form.elements["fname"].value.trim();
	const lname = form.elements["lname"].value.trim();

	alert(`${fname} ${lname}`);
}