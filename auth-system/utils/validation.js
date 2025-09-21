const validateEmail = (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(String(email).toLowerCase());
}

const validatePassword = (password) => {
    // Password must be at least 8 characters long and contain at least one number and one special character
    const re = /^(?=.*[0-9])(?=.*[!@#$%^&*])[A-Za-z0-9!@#$%^&*]{8,}$/;
    return re.test(password);
}

module.exports = {
    validateEmail,
    validatePassword
};