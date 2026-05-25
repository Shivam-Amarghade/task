let otpStore = null;

// OTP save
export const setOTP = (email, otp) => {
    otpStore = {
        email,
        otp,
        createdAt: Date.now()
    };
};

// OTP get
export const getOTP = () => {
    return otpStore;
};

// OTP clear
export const clearOTP = () => {
    otpStore = null;
};