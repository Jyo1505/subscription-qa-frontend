const title = document.getElementById("title");

// alert("question.js loaded");

function ask() {
  // alert("ask() called");

  fetch("https://subscription-qa-system.onrender.com/api/questions/ask", {
    method: "POST",
    headers: {
      "Authorization": localStorage.getItem("token"),
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ title: title.value })
  })
  .then(async res => {
    const data = await res.json();

    if (!res.ok) {
      alert(data.message);
      return;
    }

    console.log("SERVER RESPONSE:", data);
    document.getElementById("aiAnswer").value = data.aiAnswer;
  })
  .catch(err => {
    console.error(err);
    alert("Session expired or server error. Please login again.");
  });
}
