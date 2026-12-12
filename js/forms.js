/*
 * Sends every <form data-web3forms> on the page to Web3Forms (https://web3forms.com)
 * and shows the result inline. The access key comes from js/config.js.
 */
(function () {
  "use strict";

  var ENDPOINT = "https://api.web3forms.com/submit";
  var key = (window.ZONU_CONFIG || {}).web3formsKey || "";
  var keyMissing = !key || key.indexOf("YOUR_") === 0;

  function setStatus(form, type, message) {
    var status = form.querySelector(".form-status");
    if (!status) return;
    status.className = "form-status is-" + type;
    status.textContent = message;
  }

  function init(form) {
    var button = form.querySelector("[type=submit]");
    var label = button ? button.innerHTML : "";

    form.addEventListener("submit", function (event) {
      event.preventDefault();

      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      if (keyMissing) {
        setStatus(form, "error", "This form isn't connected yet. Please try again later.");
        return;
      }

      var data = Object.fromEntries(new FormData(form).entries());
      // Honeypot: real people never fill this hidden field
      if (data.botcheck) return;
      delete data.botcheck;
      data.access_key = key;
      data.from_name = "ZONU! website";
      data.page = window.location.pathname;

      if (button) {
        button.disabled = true;
        button.innerHTML = '<span class="btn-text">Sending…</span>';
      }
      setStatus(form, "pending", "Sending your message…");

      fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(data)
      })
        .then(function (response) {
          return response.json().catch(function () { return {}; }).then(function (json) {
            if (!response.ok || !json.success) throw new Error(json.message || "Request failed");
          });
        })
        .then(function () {
          form.reset();
          setStatus(form, "success", form.getAttribute("data-success") || "Thanks! Your message has been sent. We'll get back to you soon.");
        })
        .catch(function () {
          setStatus(form, "error", "Sorry, something went wrong and your message wasn't sent. Please try again in a minute.");
        })
        .then(function () {
          if (button) {
            button.disabled = false;
            button.innerHTML = label;
          }
        });
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    Array.prototype.forEach.call(document.querySelectorAll("form[data-web3forms]"), init);
  });
})();
