export const validatePassword = (password)=>{
    const minLength = password.length>=8;
    const hasUppercase=/[A-Z]/.test(password);
    const hasLowercase=/[a-z]/.test(password);
    const hasNumber=/[0-9]/.test(password);
    const hasSpecialChar = /[^A-Za-z0-9]/.test(password);
    return(
        minLength && hasUppercase && hasLowercase && hasNumber && hasSpecialChar 
    );
};