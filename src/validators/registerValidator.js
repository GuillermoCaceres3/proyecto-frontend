const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d).{6,}$/;  

export const validateRegisterForm = () => {
    const newErrors = {};
    if (!username) {
        newErrors.username = "El nombre de usuario es requerido.";
    }
    if (!email) {
        newErrors.email = "El correo es requerido.";
    } else if (!emailRegex.test(email)) {
        newErrors.email = "El formato del correo no es válido.";
    }
    if (!password) {
        newErrors.password = "La contraseña es requerida.";
    } else if (!passwordRegex.test(password)) {
        newErrors.password = "La contraseña debe tener al menos 8 caracteres, incluyendo una mayúscula, una minúscula, un número y un carácter especial.";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
};