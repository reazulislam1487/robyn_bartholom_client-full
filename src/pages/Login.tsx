/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useNavigate } from "react-router-dom";
import { useLoginMutation } from "@/redux/features/auth/auth.api";
import Cookies from "js-cookie";
import { Eye, EyeOff } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";

const loginSchema = z.object({
  email: z.string().email("Invalid email format"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

type LoginFormInputs = z.infer<typeof loginSchema>;

const Login = () => {
  const [login, { isLoading }] = useLoginMutation();
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormInputs>({
    resolver: zodResolver(loginSchema),
  });

  // const onSubmit = async (data: LoginFormInputs) => {
  //   try {
  //     const res = await login(data).unwrap();

  //     Cookies.set("user", JSON.stringify(res?.data?.result?.user?.email), {
  //       expires: 7,
  //       secure: true,
  //       sameSite: "strict",
  //     });

  //     if (res.success) {
  //       toast.success(res.message || "Login successful!");
  //       navigate("/dashboard");
  //     }
  //   } catch (error: any) {
  //     toast.error(error?.data?.message || "Invalid credentials!");
  //   }
  // };



const onSubmit = async (data: LoginFormInputs) => {
  try {
    const res = await login(data).unwrap();

    if (res?.data?.result) {
      const result = res.data.result;

      // Save all needed data exactly like your screenshot
      localStorage.setItem("accessToken", result.accessToken || "");
      localStorage.setItem("refreshToken", result.refreshToken || "");
      localStorage.setItem("role", result.user.role || "");
      localStorage.setItem("isLoggedIn", "true");
      localStorage.setItem("persist:auth", JSON.stringify(true)); // if you use redux-persist
      localStorage.setItem("i18nextLng", "en"); // default language
      localStorage.setItem("user", JSON.stringify(result.user));

      // Optional: notification preferences if returned separately
      if (result.user.notificationPreferences) {
        localStorage.setItem(
          "notificationPreferences",
          JSON.stringify(result.user.notificationPreferences)
        );
      }

      // Also keep the email cookie as before
      Cookies.set("user", JSON.stringify(result.user.email), {
        expires: 7,
        secure: true,
        sameSite: "strict",
      });
    }

    if (res.success) {
      toast.success(res.message || "Login successful!");
      navigate("/dashboard");
    }
  } catch (error: any) {
    toast.error(error?.data?.message || "Invalid credentials!");
  }
};


  return (
    <div className="min-h-screen bg-linear-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        {/* Card */}
        <div className="p-8">
          <div className="text-black">
            <h2 className="text-3xl font-bold text-left">Get Started</h2>
            <p className="text-left mt-2 text-gray-600">
              Sign in to continue to your account
            </p>
          </div>

          <div className="py-8">
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              {/* Email Field */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  {...register("email")}
                  placeholder="you@example.com"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 placeholder-gray-400"
                />
                {errors.email && (
                  <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>
                )}
              </div>

              {/* Password Field */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Password
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    {...register("password")}
                    placeholder="••••••••"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 pr-12 placeholder-gray-400"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 flex items-center pr-4 text-gray-500 hover:text-gray-700 transition cursor-pointer"
                  >
                    {showPassword ? <Eye size={20} />  : <EyeOff size={20} />}
                  </button>
                </div>
                {errors.password && (
                  <p className="mt-1 text-sm text-red-600">
                    {errors.password.message}
                  </p>
                )}
              </div>

              {/* Submit Button */}
              <Button
                type="submit"
                disabled={isLoading}
                className="w-full bg-blue-500 text-white font-semibold py-3 rounded-lg hover:bg-blue-600 cursor-pointer transition-colors duration-200"
              >
                {isLoading ? "Signing in..." : "Sign In"}
              </Button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;