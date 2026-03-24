import { useMutation } from "@tanstack/react-query";
import { useState } from "react";
import { SignInSendOtp, SignInVerifyOtp } from "~/services/mutations/sign_in";
import { Icon } from "@iconify/react";
import { redirect, useNavigate, useRevalidator } from "react-router";

type State = {
      target: string;
      status: "send_otp" | "verify_otp";
      token: null | string;
};

export function clientLoader() {
      const token = localStorage.getItem("_token");
      if (token) return redirect("/app");
}

function SendOtp({ state, setState }: { state: State; setState: React.Dispatch<React.SetStateAction<State>> }) {
      // TEMP: mock OTP send for frontend-only testing
      const sendOtp = useMutation({
            mutationFn: async (input: { target: string }) => {
                  return { token: "mock-token" };
            },
            onSuccess: (data) => {
                  setState((prev) => ({
                        ...prev,
                        status: "verify_otp",
                        token: data.token,
                  }));
            },
      });

      function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
            e.preventDefault();
            if (!state.target) return;

            sendOtp.mutate({
                  target: state.target,
            });
      }

      return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-950 px-4">
                  <div className="bg-white dark:bg-gray-900 p-8 rounded-2xl shadow-xl w-full max-w-md border border-gray-200 dark:border-gray-800 transition-all duration-300 hover:shadow-2xl">
                        <h1 className="text-3xl font-semibold mb-6 text-center text-gray-900 dark:text-gray-100">
                              Log In <span className="animate-wave">👋</span>
                        </h1>

                        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                              <input
                                    type="text"
                                    value={state.target}
                                    onChange={(e) => setState((prev) => ({ ...prev, target: e.target.value }))}
                                    placeholder="Enter email or number"
                                    required
                                    className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 outline-none dark:bg-gray-800 dark:border-gray-700 dark:text-gray-100 transition-all"
                              />

                              <button
                                    type="submit"
                                    disabled={sendOtp.isPending}
                                    className="bg-indigo-600 hover:bg-indigo-700 text-white py-2 rounded-lg text-sm font-medium transition-all duration-300 disabled:opacity-60 focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 dark:focus:ring-offset-gray-900"
                              >
                                    {sendOtp.isPending ? "Sending..." : "Send OTP"}
                              </button>
                        </form>
                  </div>
            </div>
      );
}

function VerifyOtp({ state, setState }: { state: State; setState: React.Dispatch<React.SetStateAction<State>> }) {
      const [otp, setOtp] = useState("");
      const navigate = useNavigate();
      const { revalidate } = useRevalidator();
      // TEMP: mock OTP verify for frontend-only testing
      const verifyOtp = useMutation({
            mutationFn: async (input: { otp: string; token: string }) => {
                  return { message: "success", access_token: "mock-access-token" };
            },
            onSuccess: (data) => {
                  localStorage.setItem("_token", data.access_token);
                  revalidate();
                  navigate("/app");
            },
      });

      const resendOtp = useMutation({
            mutationFn: async (input: { target: string }) => {
                  return { token: "mock-token" };
            },
            onSuccess: (data) => {
                  setState((prev) => ({
                        ...prev,
                        token: data.token,
                  }));
            },
      });

      function handleVerifySubmit(e: React.FormEvent<HTMLFormElement>) {
            e.preventDefault();
            if (!otp || otp.length < 6 || !state.token) return;
            verifyOtp.mutate({ token: state.token, otp });
      }

      return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-950 px-4">
                  <div className="bg-white dark:bg-gray-900 p-8 rounded-2xl shadow-xl w-full max-w-md border border-gray-200 dark:border-gray-800 transition-all duration-300 hover:shadow-2xl">
                        <h1 className="text-3xl font-semibold mb-6 text-center text-gray-900 dark:text-gray-100">Verify OTP</h1>

                        <form onSubmit={handleVerifySubmit} className="flex flex-col gap-4">
                              <div className="flex items-center justify-between text-sm text-gray-600 dark:text-gray-400">
                                    <span>Enter the OTP</span>
                                    <button
                                          type="button"
                                          onClick={() => setState({ target: "", status: "send_otp", token: null })}
                                          className="text-indigo-600 hover:text-indigo-700 flex items-center gap-1 font-medium transition"
                                    >
                                          <Icon icon="solar:pen-new-square-line-duotone" className="text-base" />
                                          Change
                                    </button>
                              </div>

                              <input
                                    type="text"
                                    value={otp}
                                    onChange={(e) => setOtp(e.target.value)}
                                    maxLength={6}
                                    placeholder="Enter 6-digit OTP"
                                    required
                                    className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 outline-none dark:bg-gray-800 dark:border-gray-700 dark:text-gray-100 transition-all"
                              />

                              <button
                                    type="submit"
                                    disabled={!otp || otp.length < 6 || verifyOtp.isPending}
                                    className="bg-indigo-600 hover:bg-indigo-700 text-white py-2 rounded-lg text-sm font-medium transition-all duration-300 disabled:opacity-60 focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 dark:focus:ring-offset-gray-900"
                              >
                                    {verifyOtp.isPending ? "Verifying..." : "Verify"}
                              </button>
                        </form>

                        <button
                              type="button"
                              className="mt-4 w-full text-indigo-600 hover:text-indigo-700 text-sm font-medium transition"
                              onClick={() => resendOtp.mutate({ target: state.target })}
                              disabled={resendOtp.isPending}
                        >
                              {resendOtp.isPending ? "Resending..." : "Resend OTP"}
                        </button>
                  </div>
            </div>
      );
}

export default function Component() {
      const [state, setState] = useState<State>({
            target: "",
            status: "send_otp",
            token: null,
      });

      return (
            <main className="bg-red-700">
                  {state.status == "send_otp" && <SendOtp state={state} setState={setState} />}
                  {state.status == "verify_otp" && <VerifyOtp state={state} setState={setState} />}
            </main>
      );
}
