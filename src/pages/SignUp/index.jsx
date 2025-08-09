import { useStore } from "@state"; //Call useStore from zustand store
import { useFormik } from "formik";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { motion } from "framer-motion";
import { signUpSchema } from "@validations";
import ImageOne from "@assets/RegisterImage.jpg";
import { FaEye, FaEyeSlash } from "react-icons/fa";

/**
 * @returns SignUp component for user registration
 * This component handles user input, form validation, and submission.
 * It uses Formik for form management and Yup for validation.
 * It also integrates with a zustand as it's global state management system to register the user.
 * It calls the register function from the zustand store to handle user registration.
 * It navigates to the sign-in page upon successful registration.
 * It displays error messages using Framer Motion for animations and Toastify for notifications.
 */
export default function SignUp() {
  const navigate = useNavigate();
  const {
    register,
    isDarkMode,
    isPasswordVisible,
    togglePassword,
    isConfirmPasswordVisible,
    togglePasswordConfirm,
  } = useStore();

  const formik = useFormik({
    initialValues: {
      fname: "",
      lname: "",
      address: "",
      contact_number: "",
      city: "",
      email: "",
      password: "",
      confirm_password: "",
    },
    validationSchema: signUpSchema,

    onSubmit: async (values) => {
      try {
        const formData = new FormData();

        formData.append("fname", values?.fname);
        formData.append("lname", values?.lname);
        formData.append("address", values?.address);
        formData.append("contact_number", values?.contact_number);
        formData.append("city", values?.city);
        formData.append("email", values?.email);
        formData.append("password", values?.password);

        if (values?.confirm_password !== values?.password) {
          toast.error("Passwords do not match");
          return;
        }

        await register(formData);
        toast.success("Account created successfully!");
        navigate("/signin");
      } catch (err) {
        err?.response?.data?.message?.map((err) => {
          return toast.error(err.error);
        });
      }
    },
  });

  return (
    <div className="w-full flex items-center justify-center">
      <div
        className={`w-4/5 mt-12 mb-12 flex items-center h-screen rounded-sm`}
      >
        {/* Left side image */}
        <div
          className={`lg:block hidden w-1/2 h-full bg-amber-700 ${
            isDarkMode ? "lg:shadow-amber-50" : "lg:shadow-lg"
          }`}
        >
          <img
            src={ImageOne}
            alt="Register"
            className="w-full h-full object-cover"
          />
        </div>
        <div
          className={`lg:w-1/2 w-full h-full items-center lg:px-6 lg:py-6 rounded-sm ${
            isDarkMode
              ? "bg-black border-white lg:shadow-amber-50"
              : "bg-white border-black lg:shadow-lg"
          } overflow-hidden`}
        >
          {/* Right side form */}
          <form onSubmit={formik.handleSubmit}>
            <div className="items-center mb-2.5">
              <h3 className="lg:text-3xl md:text-2xl text-lg font-bold text-center">
                Sign Up
              </h3>
            </div>
            <div className="flex flex-col font-medium lg:text-base md:text-base text-sm mb-2">
              <label htmlFor="fname">First Name*</label>
              <input
                type="fname"
                id="fname"
                name="fname"
                onBlur={formik.handleBlur}
                onChange={formik.handleChange}
                value={formik.values.fname}
                className={`w-full border-b ${
                  isDarkMode ? "border-white" : "border-black"
                } rounded-sm focus:outline-none focus:ring-0 lg:p-1 md:p-1.5 p-1.5`}
              />
              <div className="min-h-[1.25rem] mt-1">
                {formik.touched.fname && formik.errors.fname && (
                  <motion.p
                    initial={{ scale: 0 }}
                    animate={{ scale: 1, transition: { duration: 0.5 } }}
                    className="text-sm text-red-500"
                  >
                    {formik.errors.fname}
                  </motion.p>
                )}
              </div>
            </div>

            <div className="flex flex-col font-medium lg:text-base md:text-base text-sm mb-2">
              <label htmlFor="lname">Last Name*</label>
              <input
                type="lname"
                id="lname"
                name="lname"
                onBlur={formik.handleBlur}
                onChange={formik.handleChange}
                value={formik.values.lname}
                className={`w-full border-b ${
                  isDarkMode ? "border-white" : "border-black"
                } rounded-sm focus:outline-none focus:ring-0 lg:p-1 md:p-1.5 p-1.5`}
              />

              <div className="min-h-[1.25rem] mt-1">
                {formik.touched.lname && formik.errors.lname && (
                  <motion.p
                    initial={{ scale: 0 }}
                    animate={{ scale: 1, transition: { duration: 0.5 } }}
                    className="text-sm text-red-500"
                  >
                    {formik.errors.lname}
                  </motion.p>
                )}
              </div>
            </div>

            <div className="flex flex-col font-medium lg:text-base md:text-base text-sm mb-2">
              <label htmlFor="address">Address*</label>
              <input
                type="address"
                id="address"
                name="address"
                onBlur={formik.handleBlur}
                onChange={formik.handleChange}
                value={formik.values.address}
                className={`w-full border-b ${
                  isDarkMode ? "border-white" : "border-black"
                } rounded-sm focus:outline-none focus:ring-0 lg:p-1 md:p-1.5 p-1.5`}
              />

              <div className="min-h-[1.25rem] mt-1">
                {formik.touched.address && formik.errors.address && (
                  <motion.p
                    initial={{ scale: 0 }}
                    animate={{ scale: 1, transition: { duration: 0.5 } }}
                    className="text-sm text-red-500"
                  >
                    {formik.errors.address}
                  </motion.p>
                )}
              </div>
            </div>

            <div className="flex flex-col font-medium lg:text-base md:text-base text-sm mb-2">
              <label htmlFor="contact_number">Contact Number*</label>
              <input
                type="contact_number"
                id="contact_number"
                name="contact_number"
                onBlur={formik.handleBlur}
                onChange={formik.handleChange}
                value={formik.values.contact_number}
                className={`w-full border-b ${
                  isDarkMode ? "border-white" : "border-black"
                } rounded-sm focus:outline-none focus:ring-0 lg:p-1 md:p-1.5 p-1.5`}
              />

              <div className="min-h-[1.25rem] mt-1">
                {formik.touched.contact_number &&
                  formik.errors.contact_number && (
                    <motion.p
                      initial={{ scale: 0 }}
                      animate={{ scale: 1, transition: { duration: 0.5 } }}
                      className="text-sm text-red-500"
                    >
                      {formik.errors.contact_number}
                    </motion.p>
                  )}
              </div>
            </div>

            <div className="flex flex-col font-medium lg:text-base md:text-base text-sm mb-2">
              <label htmlFor="city">City*</label>
              <input
                type="city"
                id="city"
                name="city"
                onBlur={formik.handleBlur}
                onChange={formik.handleChange}
                value={formik.values.city}
                className={`w-full border-b ${
                  isDarkMode ? "border-white" : "border-black"
                } rounded-sm focus:outline-none focus:ring-0 lg:p-1 md:p-1.5 p-1.5`}
              />

              <div className="min-h-[1.25rem] mt-1">
                {formik.touched.city && formik.errors.city && (
                  <motion.p
                    initial={{ scale: 0 }}
                    animate={{ scale: 1, transition: { duration: 0.5 } }}
                    className="text-sm text-red-500"
                  >
                    {formik.errors.city}
                  </motion.p>
                )}
              </div>
            </div>

            <div className="flex flex-col font-medium lg:text-base md:text-base text-sm mb-2">
              <label htmlFor="email">Email*</label>
              <input
                type="email"
                id="email"
                name="email"
                onBlur={formik.handleBlur}
                onChange={formik.handleChange}
                value={formik.values.email}
                className={`w-full border-b ${
                  isDarkMode ? "border-white" : "border-black"
                } rounded-sm focus:outline-none focus:ring-0 lg:p-1 md:p-1.5 p-1.5`}
              />
              <div className="min-h-[1.25rem] mt-1">
                {formik.touched.email && formik.errors.email && (
                  <motion.p
                    initial={{ scale: 0 }}
                    animate={{ scale: 1, transition: { duration: 0.5 } }}
                    className="text-sm text-red-500"
                  >
                    {formik.errors.email}
                  </motion.p>
                )}
              </div>
            </div>

            <div className="flex flex-col font-medium lg:text-base md:text-base text-sm mb-2">
              <label htmlFor="password">Password*</label>
              <div className="flex items-center justify-start">
                <input
                  type={isPasswordVisible ? "text" : "password"}
                  id="password"
                  name="password"
                  onBlur={formik.handleBlur}
                  onChange={formik.handleChange}
                  value={formik.values.password}
                  className={`w-full border-b ${
                    isDarkMode ? "border-white" : "border-black"
                  } rounded-sm focus:outline-none focus:ring-0 lg:p-1 md:p-1.5 p-1.5`}
                />
                <div className="ml-2">
                  {isPasswordVisible ? (
                    <FaEye
                      onClick={togglePassword}
                      className="text-lg -ml-6 mb-[14px] cursor-pointer"
                    />
                  ) : (
                    <FaEyeSlash
                      onClick={togglePassword}
                      className="text-lg -ml-6 mb-[14px] cursor-pointer"
                    />
                  )}
                </div>
              </div>

              <div className="min-h-[1.25rem] mt-1">
                {formik.touched.password && formik.errors.password && (
                  <motion.p
                    initial={{ scale: 0 }}
                    animate={{ scale: 1, transition: { duration: 0.5 } }}
                    className="text-sm text-red-500"
                  >
                    {formik.errors.password}
                  </motion.p>
                )}
              </div>
            </div>

            <div className="flex flex-col font-medium lg:text-base md:text-base text-sm mb-2">
              <label htmlFor="confirm_password">Confirm Password*</label>
              <div className="flex items-center justify-start">
                <input
                  type={isConfirmPasswordVisible ? "text" : "password"}
                  id="confirm_password"
                  name="confirm_password"
                  onBlur={formik.handleBlur}
                  onChange={formik.handleChange}
                  value={formik.values.confirm_password}
                  className={`w-full border-b ${
                    isDarkMode ? "border-white" : "border-black"
                  } rounded-sm focus:outline-none focus:ring-0 lg:p-1 md:p-1.5 p-1.5`}
                />

                <div className="ml-2">
                  {isConfirmPasswordVisible ? (
                    <FaEye
                      onClick={togglePasswordConfirm}
                      className="text-lg -ml-6 mb-[14px] cursor-pointer"
                    />
                  ) : (
                    <FaEyeSlash
                      onClick={togglePasswordConfirm}
                      className="text-lg -ml-6 mb-[14px] cursor-pointer"
                    />
                  )}
                </div>
              </div>

              <div className="min-h-[1.25rem] mt-1">
                {formik.touched.confirm_password &&
                  formik.errors.confirm_password && (
                    <motion.p
                      initial={{ scale: 0 }}
                      animate={{ scale: 1, transition: { duration: 0.5 } }}
                      className="text-sm text-red-500"
                    >
                      {formik.errors.confirm_password}
                    </motion.p>
                  )}
              </div>
            </div>

            <div className="flex justify-center items-center mt-4">
              <button
                disabled={!formik.isValid || formik.isSubmitting}
                className={`cursor-pointer rounded-sm ${
                  isDarkMode ? "bg-white text-black" : "bg-black text-white"
                } px-2 py-2 w-full ${
                  !formik.isValid ? "cursor-not-allowed opacity-50" : ""
                }`}
                type="submit"
              >
                Create Account
              </button>
            </div>
          </form>
          <h3 className="lg:text-base md:text-base text-sm lg:font-medium md:font-medium text-center mt-4">
            Already have an account ?{" "}
            <span
              onClick={() => navigate("/signin")}
              className="underline cursor-pointer text text-blue-500"
            >
              Login
            </span>
          </h3>
        </div>
      </div>
    </div>
  );
}
