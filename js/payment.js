const API = "https://subscription-qa-system.onrender.com/api";

function subscribe(plan) {
  fetch(`${API}/payment/order`, {
    method: "POST",
    headers: {
      "Authorization": localStorage.getItem("token"),
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ plan })
  })
  .then(res => res.json())
  .then(order => {
    if (order.message) {
      alert(order.message);
      return;
    }

    const options = {
      key: "rzp_test_xxxxxxxx", // Razorpay TEST key
      amount: order.amount,
      currency: "INR",
      name: "StackOverflow Clone",
      description: `${plan} Plan Subscription`,
      order_id: order.id,

      handler: function (response) {
        confirmPayment(plan, response);
      },

      theme: {
        color: "#0a66c2"
      }
    };

    const rzp = new Razorpay(options);
    rzp.open();
  })
  .catch(err => alert("Payment failed"));
}

function confirmPayment(plan, paymentData) {
  fetch(`${API}/payment/confirm`, {
    method: "POST",
    headers: {
      "Authorization": localStorage.getItem("token"),
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      plan,
      paymentId: paymentData.razorpay_payment_id
    })
  })
  .then(res => res.json())
  .then(() => {
    alert("Subscription activated successfully!");
    window.location = "ask.html";
  });
}
