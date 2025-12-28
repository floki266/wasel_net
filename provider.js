document.addEventListener("DOMContentLoaded", () => {
  const provider = JSON.parse(localStorage.getItem("selectedProvider"));

  if (!provider) {
    window.location.href = "home.html";
    return;
  }

  document.getElementById("providerName").innerText = provider.name;
  document.getElementById("providerLogo").src = provider.logo;
});

function goRegister() {
  window.location.href = "provider-register.html";
}

function loginProvider() {
  const contract = document.getElementById("contractNumber").value.trim();

  if (!contract) {
    alert("الرجاء إدخال رقم العقد");
    return;
  }

  // حفظ بيانات دخول المزود
  localStorage.setItem("providerSession", JSON.stringify({
    contractNumber: contract,
    provider: JSON.parse(localStorage.getItem("selectedProvider"))
  }));

  // الانتقال لواجهة حساب المزود
  window.location.href = "provider-account.html";
}
