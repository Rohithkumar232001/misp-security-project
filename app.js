function insecure(userInput) {
    var password = "superSecret123"; // Hardcoded secret

    // XSS vulnerability
    document.write(userInput);

    return password;
}

insecure("<script>alert('XSS')</script>");
