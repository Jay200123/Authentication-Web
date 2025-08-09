import { useStore } from "@state";
import { useFormik } from "formik";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { signInSchema } from "@validations";
import { motion } from "framer-motion";
import { FaEye, FaEyeSlash } from "react-icons/fa";

export default function SignIn() {
  const navigate = useNavigate();
  const { login, isDarkMode, isPasswordVisible, togglePassword } = useStore();

  const formik = useFormik({
    initialValues: {
      email: "",
      password: "",
    },
    validationSchema: signInSchema, // Add your validation schema here

    onSubmit: async (values) => {
      try {
        await login(values.email, values.password);
        toast.success("Login successful!");
        navigate("/profile");
      } catch (err) {
        toast.error(err?.response?.data?.message);
      }
    },
  });

  return (
    <div className="flex h-screen items-center justify-center">
      <div className="lg:w-[22rem] lg:h-[25rem] lg:shadow-md px-3 py-3 rounded-md">
        <div className="mx-1.5 my-1.5 px-2.5 py-2.5">
          <h3 className="lg:text-2xl md:text-lg text-base text-center">
            Sign In
          </h3>
        </div>
        <form onSubmit={formik.handleSubmit}>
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

          <div className="mt-3 mb-3">
            <p className="text-center">
              Don't have an account ?{" "}
              <span
                onClick={() => navigate("/signup")}
                className="text-blue-500 underline cursor-pointer"
              >
                Sign Up
              </span>
            </p>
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
              Sign In
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
