export const validateLoginForm = () => {
    const newErrors = {};
    if (!email) {
        newErrors.email = "El correo es requerido.";
    }
    if (!password) {
        newErrors.password = "La contraseña es requerida.";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
};