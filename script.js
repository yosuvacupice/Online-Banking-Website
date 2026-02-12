// =================== INPUTS CHANGE ================
if (document.querySelectorAll(".input_placeholder_change").length > 0) {
  const inputs = document.querySelectorAll(".input_placeholder_change");
  inputs.forEach(function (input) {
    input.addEventListener("focus", function () {
      const newPlaceholder = input.getAttribute("data-input");
      setTimeout(function () {
        input.setAttribute("placeholder", newPlaceholder);
      }, 1000);
    });
  });
}

// =============== REGISTER TO OTP TOGGLE ===============
const registerForm = document.querySelector(".register_form");
const registerSection = document.querySelector(".register_section");
const otpSection = document.querySelector(".otp_section");

if (registerForm && registerSection && otpSection) {
  registerForm.addEventListener("submit", function (event) {
    event.preventDefault();
    registerSection.style.display = "none";
    otpSection.style.display = "block";
  });
}

// =============== OTP INPUT AUTO MOVE ===============
const otpInputs = document.querySelectorAll(".otp_inputs input");
if (otpInputs.length > 0) {
  otpInputs.forEach(function (input, index) {
    input.addEventListener("input", function () {
      input.value = input.value.replace(/[^0-9]/g, "");
      if (input.value && index < otpInputs.length - 1) {
        otpInputs[index + 1].focus();
      }
    });

    input.addEventListener("keydown", function (event) {
      if (event.key === "Backspace" && !input.value && index > 0) {
        otpInputs[index - 1].focus();
      }
    });
  });
}

// =============== DASHBOARD TRANSFER FLOW ===============
const dashboardContainer = document.querySelector(".dashboard_container");
const transferMoneyContainer = document.querySelector(".transfer_money_container");
const notificationContainer = document.querySelector(".notification_container");
const profileContainer = document.querySelector(".profile_container");
const accountContainer = document.querySelector(".account_container");
const paymentContainer = document.querySelector(".payment_container");
const transactionContainer = document.querySelector(".transaction_container");
const statementContainer = document.querySelector(".statement_container");
const cardContainer = document.querySelector(".card_container");
const helpContainer = document.querySelector(".help_container");
const openTransferButton = document.querySelector(".js-open-transfer");
const dashboardBellButton = document.querySelector(".dashboard_bell");
const dashboardAvatar = document.querySelector(".dashboard_avatar");
const backToDashboardButton = document.querySelector(".js-back-dashboard");
const backToDashboardFromProfile = document.querySelector(".js-back-dashboard-profile");
const backToDashboardFromAccount = document.querySelector(".js-back-dashboard-account");
const backToDashboardFromPayment = document.querySelector(".js-back-dashboard-payment");
const backToDashboardFromTransaction = document.querySelector(".js-back-dashboard-transaction");
const backToDashboardFromStatement = document.querySelector(".js-back-dashboard-statement");
const backToDashboardFromCard = document.querySelector(".js-back-dashboard-card");
const backToDashboardFromHelp = document.querySelector(".js-back-dashboard-help");
const openProfileLinks = document.querySelectorAll(".js-open-profile");
const openAccountLinks = document.querySelectorAll(".js-open-account");
const openPaymentLinks = document.querySelectorAll(".js-open-payment");
const openTransactionLinks = document.querySelectorAll(".js-open-transaction");
const openStatementLinks = document.querySelectorAll(".js-open-statement");
const openCardLinks = document.querySelectorAll(".js-open-card");
const openHelpLinks = document.querySelectorAll(".js-open-help");
const sendMoneyForm = document.querySelector(".tm_send_form");
const addBeneficiaryButton = document.querySelector(".js-add-beneficiary");
const beneficiaryForm = document.querySelector(".tm_beneficiary_form");
const beneficiaryCancelButton = document.querySelector(".js-beneficiary-cancel");
const tmSendStep = document.querySelector(".tm_send_step");
const tmSuccessStep = document.querySelector(".tm_success_step");
const tmBeneficiaryStep = document.querySelector(".tm_beneficiary_step");
const payForm = document.querySelector(".pay_form");
const payTabs = document.querySelectorAll(".pay_tabs:not(.static) button");
const payConfirmBillType = document.querySelector(".js-confirm-bill-type");
const payConfirmProvider = document.querySelector(".js-confirm-provider");
const payNowButton = document.querySelector(".js-pay-now");
const payCancelButton = document.querySelector(".js-pay-cancel");
const backPaymentsButton = document.querySelector(".js-back-payments");
const payFormStep = document.querySelector(".pay_form_step");
const payConfirmStep = document.querySelector(".pay_confirm_step");
const paySuccessStep = document.querySelector(".pay_success_step");
const payProviderSelect = document.querySelector("#pay_provider");

function showTransferStep(stepName) {
  if (!tmSendStep || !tmSuccessStep || !tmBeneficiaryStep) return;
  tmSendStep.classList.remove("active");
  tmSuccessStep.classList.remove("active");
  tmBeneficiaryStep.classList.remove("active");

  if (stepName === "send") tmSendStep.classList.add("active");
  if (stepName === "success") tmSuccessStep.classList.add("active");
  if (stepName === "beneficiary") tmBeneficiaryStep.classList.add("active");
}

function showPaymentStep(stepName) {
  if (!payFormStep || !payConfirmStep || !paySuccessStep) return;
  payFormStep.classList.remove("active");
  payConfirmStep.classList.remove("active");
  paySuccessStep.classList.remove("active");

  if (stepName === "form") payFormStep.classList.add("active");
  if (stepName === "confirm") payConfirmStep.classList.add("active");
  if (stepName === "success") paySuccessStep.classList.add("active");
}

if (openTransferButton && dashboardContainer && transferMoneyContainer) {
  openTransferButton.addEventListener("click", function () {
    dashboardContainer.style.display = "none";
    if (notificationContainer) notificationContainer.style.display = "none";
    if (profileContainer) profileContainer.style.display = "none";
    if (accountContainer) accountContainer.style.display = "none";
    if (paymentContainer) paymentContainer.style.display = "none";
    if (transactionContainer) transactionContainer.style.display = "none";
    if (statementContainer) statementContainer.style.display = "none";
    if (cardContainer) cardContainer.style.display = "none";
    if (helpContainer) helpContainer.style.display = "none";
    transferMoneyContainer.style.display = "block";
    showTransferStep("send");
  });
}

if (sendMoneyForm) {
  sendMoneyForm.addEventListener("submit", function (event) {
    event.preventDefault();
    showTransferStep("success");
  });
}

if (addBeneficiaryButton) {
  addBeneficiaryButton.addEventListener("click", function () {
    showTransferStep("beneficiary");
  });
}

if (beneficiaryCancelButton) {
  beneficiaryCancelButton.addEventListener("click", function () {
    showTransferStep("success");
  });
}

if (beneficiaryForm && dashboardContainer && transferMoneyContainer) {
  beneficiaryForm.addEventListener("submit", function (event) {
    event.preventDefault();
    transferMoneyContainer.style.display = "none";
    dashboardContainer.style.display = "grid";
    showTransferStep("send");
    beneficiaryForm.reset();
    if (sendMoneyForm) sendMoneyForm.reset();
  });
}

// =============== DASHBOARD NOTIFICATION FLOW ===============
if (dashboardBellButton && dashboardContainer && notificationContainer) {
  dashboardBellButton.addEventListener("click", function () {
    dashboardContainer.style.display = "none";
    if (transferMoneyContainer) transferMoneyContainer.style.display = "none";
    if (profileContainer) profileContainer.style.display = "none";
    if (accountContainer) accountContainer.style.display = "none";
    if (paymentContainer) paymentContainer.style.display = "none";
    if (transactionContainer) transactionContainer.style.display = "none";
    if (statementContainer) statementContainer.style.display = "none";
    if (cardContainer) cardContainer.style.display = "none";
    if (helpContainer) helpContainer.style.display = "none";
    notificationContainer.style.display = "grid";
  });
}

if (backToDashboardButton && dashboardContainer && notificationContainer) {
  backToDashboardButton.addEventListener("click", function (event) {
    event.preventDefault();
    notificationContainer.style.display = "none";
    dashboardContainer.style.display = "grid";
  });
}

// =============== DASHBOARD PROFILE FLOW ===============
if (dashboardAvatar && dashboardContainer && profileContainer) {
  dashboardAvatar.addEventListener("click", function () {
    dashboardContainer.style.display = "none";
    if (transferMoneyContainer) transferMoneyContainer.style.display = "none";
    if (notificationContainer) notificationContainer.style.display = "none";
    if (accountContainer) accountContainer.style.display = "none";
    if (paymentContainer) paymentContainer.style.display = "none";
    if (transactionContainer) transactionContainer.style.display = "none";
    if (statementContainer) statementContainer.style.display = "none";
    if (cardContainer) cardContainer.style.display = "none";
    if (helpContainer) helpContainer.style.display = "none";
    profileContainer.style.display = "grid";
  });
}

if (backToDashboardFromProfile && dashboardContainer && profileContainer) {
  backToDashboardFromProfile.addEventListener("click", function (event) {
    event.preventDefault();
    profileContainer.style.display = "none";
    dashboardContainer.style.display = "grid";
  });
}

if (openProfileLinks.length > 0 && profileContainer) {
  openProfileLinks.forEach(function (link) {
    link.addEventListener("click", function (event) {
      event.preventDefault();
      if (dashboardContainer) dashboardContainer.style.display = "none";
      if (transferMoneyContainer) transferMoneyContainer.style.display = "none";
      if (notificationContainer) notificationContainer.style.display = "none";
      if (accountContainer) accountContainer.style.display = "none";
      if (paymentContainer) paymentContainer.style.display = "none";
      if (transactionContainer) transactionContainer.style.display = "none";
      if (statementContainer) statementContainer.style.display = "none";
      if (cardContainer) cardContainer.style.display = "none";
      if (helpContainer) helpContainer.style.display = "none";
      profileContainer.style.display = "grid";
    });
  });
}

// =============== DASHBOARD ACCOUNT FLOW ===============
if (openAccountLinks.length > 0 && accountContainer) {
  openAccountLinks.forEach(function (link) {
    link.addEventListener("click", function (event) {
      event.preventDefault();
      if (dashboardContainer) dashboardContainer.style.display = "none";
      if (transferMoneyContainer) transferMoneyContainer.style.display = "none";
      if (notificationContainer) notificationContainer.style.display = "none";
      if (profileContainer) profileContainer.style.display = "none";
      if (paymentContainer) paymentContainer.style.display = "none";
      if (transactionContainer) transactionContainer.style.display = "none";
      if (statementContainer) statementContainer.style.display = "none";
      if (cardContainer) cardContainer.style.display = "none";
      if (helpContainer) helpContainer.style.display = "none";
      accountContainer.style.display = "grid";
    });
  });
}

if (backToDashboardFromAccount && dashboardContainer && accountContainer) {
  backToDashboardFromAccount.addEventListener("click", function (event) {
    event.preventDefault();
    accountContainer.style.display = "none";
    dashboardContainer.style.display = "grid";
  });
}

// =============== DASHBOARD PAYMENT FLOW ===============
if (openPaymentLinks.length > 0 && paymentContainer) {
  openPaymentLinks.forEach(function (link) {
    link.addEventListener("click", function (event) {
      event.preventDefault();
      if (dashboardContainer) dashboardContainer.style.display = "none";
      if (transferMoneyContainer) transferMoneyContainer.style.display = "none";
      if (notificationContainer) notificationContainer.style.display = "none";
      if (profileContainer) profileContainer.style.display = "none";
      if (accountContainer) accountContainer.style.display = "none";
      if (transactionContainer) transactionContainer.style.display = "none";
      if (statementContainer) statementContainer.style.display = "none";
      if (cardContainer) cardContainer.style.display = "none";
      if (helpContainer) helpContainer.style.display = "none";
      paymentContainer.style.display = "grid";
      showPaymentStep("form");
    });
  });
}

if (backToDashboardFromPayment && dashboardContainer && paymentContainer) {
  backToDashboardFromPayment.addEventListener("click", function (event) {
    event.preventDefault();
    paymentContainer.style.display = "none";
    dashboardContainer.style.display = "grid";
    showPaymentStep("form");
  });
}

// =============== DASHBOARD TRANSACTION FLOW ===============
if (openTransactionLinks.length > 0 && transactionContainer) {
  openTransactionLinks.forEach(function (link) {
    link.addEventListener("click", function (event) {
      event.preventDefault();
      if (dashboardContainer) dashboardContainer.style.display = "none";
      if (transferMoneyContainer) transferMoneyContainer.style.display = "none";
      if (notificationContainer) notificationContainer.style.display = "none";
      if (profileContainer) profileContainer.style.display = "none";
      if (accountContainer) accountContainer.style.display = "none";
      if (paymentContainer) paymentContainer.style.display = "none";
      if (statementContainer) statementContainer.style.display = "none";
      if (cardContainer) cardContainer.style.display = "none";
      if (helpContainer) helpContainer.style.display = "none";
      transactionContainer.style.display = "grid";
    });
  });
}

if (backToDashboardFromTransaction && dashboardContainer && transactionContainer) {
  backToDashboardFromTransaction.addEventListener("click", function (event) {
    event.preventDefault();
    transactionContainer.style.display = "none";
    dashboardContainer.style.display = "grid";
  });
}

// =============== DASHBOARD STATEMENT FLOW ===============
if (openStatementLinks.length > 0 && statementContainer) {
  openStatementLinks.forEach(function (link) {
    link.addEventListener("click", function (event) {
      event.preventDefault();
      if (dashboardContainer) dashboardContainer.style.display = "none";
      if (transferMoneyContainer) transferMoneyContainer.style.display = "none";
      if (notificationContainer) notificationContainer.style.display = "none";
      if (profileContainer) profileContainer.style.display = "none";
      if (accountContainer) accountContainer.style.display = "none";
      if (paymentContainer) paymentContainer.style.display = "none";
      if (transactionContainer) transactionContainer.style.display = "none";
      if (cardContainer) cardContainer.style.display = "none";
      if (helpContainer) helpContainer.style.display = "none";
      statementContainer.style.display = "grid";
    });
  });
}

if (backToDashboardFromStatement && dashboardContainer && statementContainer) {
  backToDashboardFromStatement.addEventListener("click", function (event) {
    event.preventDefault();
    statementContainer.style.display = "none";
    dashboardContainer.style.display = "grid";
  });
}

// =============== DASHBOARD CARD FLOW ===============
if (openCardLinks.length > 0 && cardContainer) {
  openCardLinks.forEach(function (link) {
    link.addEventListener("click", function (event) {
      event.preventDefault();
      if (dashboardContainer) dashboardContainer.style.display = "none";
      if (transferMoneyContainer) transferMoneyContainer.style.display = "none";
      if (notificationContainer) notificationContainer.style.display = "none";
      if (profileContainer) profileContainer.style.display = "none";
      if (accountContainer) accountContainer.style.display = "none";
      if (paymentContainer) paymentContainer.style.display = "none";
      if (transactionContainer) transactionContainer.style.display = "none";
      if (statementContainer) statementContainer.style.display = "none";
      if (helpContainer) helpContainer.style.display = "none";
      cardContainer.style.display = "grid";
    });
  });
}

if (backToDashboardFromCard && dashboardContainer && cardContainer) {
  backToDashboardFromCard.addEventListener("click", function (event) {
    event.preventDefault();
    cardContainer.style.display = "none";
    dashboardContainer.style.display = "grid";
  });
}

// =============== DASHBOARD HELP FLOW ===============
if (openHelpLinks.length > 0 && helpContainer) {
  openHelpLinks.forEach(function (link) {
    link.addEventListener("click", function (event) {
      event.preventDefault();
      if (dashboardContainer) dashboardContainer.style.display = "none";
      if (transferMoneyContainer) transferMoneyContainer.style.display = "none";
      if (notificationContainer) notificationContainer.style.display = "none";
      if (profileContainer) profileContainer.style.display = "none";
      if (accountContainer) accountContainer.style.display = "none";
      if (paymentContainer) paymentContainer.style.display = "none";
      if (transactionContainer) transactionContainer.style.display = "none";
      if (statementContainer) statementContainer.style.display = "none";
      if (cardContainer) cardContainer.style.display = "none";
      helpContainer.style.display = "grid";
    });
  });
}

if (backToDashboardFromHelp && dashboardContainer && helpContainer) {
  backToDashboardFromHelp.addEventListener("click", function (event) {
    event.preventDefault();
    helpContainer.style.display = "none";
    dashboardContainer.style.display = "grid";
  });
}

if (payTabs.length > 0) {
  payTabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      payTabs.forEach(function (item) {
        item.classList.remove("active");
      });
      tab.classList.add("active");
    });
  });
}

if (payForm) {
  payForm.addEventListener("submit", function (event) {
    event.preventDefault();
    const activeTab = document.querySelector(".pay_tabs:not(.static) button.active");
    if (activeTab && payConfirmBillType) {
      payConfirmBillType.textContent = activeTab.getAttribute("data-bill-type") || "Electricity";
    }
    if (payConfirmProvider) {
      payConfirmProvider.textContent = payProviderSelect && payProviderSelect.value ? payProviderSelect.value : "Mobile Network";
    }
    showPaymentStep("confirm");
  });
}

if (payCancelButton) {
  payCancelButton.addEventListener("click", function () {
    showPaymentStep("form");
  });
}

if (payNowButton) {
  payNowButton.addEventListener("click", function () {
    showPaymentStep("success");
  });
}

if (backPaymentsButton) {
  backPaymentsButton.addEventListener("click", function () {
    showPaymentStep("form");
  });
}

// ======================= THE END =======================