// Contact Form Scripts (FormSubmit AJAX handler)

$(function () {
    var $form = $("#contact-form");
    if (!$form.length) return;

    // Disable native browser tooltips when JS is active so inline .with-errors messages display
    $form.attr("novalidate", "novalidate");

    var $submitBtn = $form.find(".submit-btn");
    var $response = $form.find(".form-response");
    var defaultBtnText = $submitBtn.text();

    // Clear field error when user types
    $form.find("input, textarea").on("input", function () {
        var $group = $(this).closest(".form-group");
        $group.removeClass("has-error");
        $group.find(".with-errors").text("");
    });

    function validateField($field) {
        var el = $field[0];
        var $group = $field.closest(".form-group");
        var $error = $group.find(".with-errors");
        var val = $.trim($field.val());

        if (!val || !el.checkValidity()) {
            $group.addClass("has-error");
            $error.text($field.data("error") || "Please fill out this field.");
            return false;
        }

        $group.removeClass("has-error");
        $error.text("");
        return true;
    }

    $form.on("submit", function (event) {
        event.preventDefault();
        $response.text("").css("color", "");

        var isNameValid = validateField($("#name"));
        var isEmailValid = validateField($("#email"));
        var isMessageValid = validateField($("#message"));

        if (!isNameValid || !isEmailValid || !isMessageValid) {
            return;
        }

        var name = $.trim($("#name").val());
        var email = $.trim($("#email").val());
        var message = $.trim($("#message").val());
        var honey = $form.find("input[name='_honey']").val() || "";

        $submitBtn.prop("disabled", true).addClass("disabled").text("Sending...");

        fetch("https://formsubmit.co/ajax/b5df43abdbf579552d044e2a0b6d684b", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Accept": "application/json"
            },
            body: JSON.stringify({
                name: name,
                email: email,
                message: message,
                _subject: "New message from portfolio website",
                _honey: honey
            })
        })
            .then(function (res) {
                return res.json().then(function (data) {
                    if (!res.ok || (data.success !== true && data.success !== "true")) {
                        throw new Error(data.message || "Submission failed");
                    }
                    return data;
                });
            })
            .then(function () {
                $response
                    .text("Thanks! Your message has been sent.")
                    .css("color", "#2e7d32");
                $form[0].reset();
            })
            .catch(function () {
                $response
                    .text("Sorry, something went wrong. Please email nishant2raj@gmail.com directly.")
                    .css("color", "#c62828");
            })
            .finally(function () {
                $submitBtn.prop("disabled", false).removeClass("disabled").text(defaultBtnText);
            });
    });
});
