import {
  ClipboardEvent,
  KeyboardEvent,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { AuthenticationService } from "../../../generated/services/AuthenticationService";
import { toast } from "react-toastify";
import { GlobalContext } from "../../Context/Context";

const VerifyOtp = ({ email }: { email: string }) => {
  const [otp, setOtp] = useState<string[]>(["", "", "", ""]);
  const { loginUser } = useContext(GlobalContext);
  const [resendLoading, setResendLoading] = useState(false);
  // const [otp, setOtp] = useState<string[]>(["", "", "", ""]);
  const [isVerifying, setIsVerifying] = useState(false);
  const [error, setError] = useState<string | null>(null);
  // Create refs for each input
  const inputRefs = [
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null),
  ];
  // Handle input change
  const handleChange = (index: number, value: string) => {
    // Only allow numbers
    if (!/^\d*$/.test(value)) return;

    // Update the OTP array
    const newOtp = [...otp];
    newOtp[index] = value.slice(0, 1); // Only take the first character

    setOtp(newOtp);

    // If a digit was entered and there's a next input, focus it
    if (value && index < 3) {
      inputRefs[index + 1].current?.focus();
    }
  };

  // Handle key down events for navigation
  const handleKeyDown = (index: number, e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      // If current input is empty and backspace is pressed, focus previous input
      inputRefs[index - 1].current?.focus();
    } else if (e.key === "ArrowLeft" && index > 0) {
      // Left arrow moves focus to previous input
      inputRefs[index - 1].current?.focus();
    } else if (e.key === "ArrowRight" && index < 3) {
      // Right arrow moves focus to next input
      inputRefs[index + 1].current?.focus();
    }
  };

  // Handle paste event
  const handlePaste = (e: ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData("text/plain").trim();

    // Check if pasted content is a 4-digit number
    if (/^\d{4}$/.test(pastedData)) {
      const digits = pastedData.split("");
      setOtp(digits);

      // Focus the last input
      inputRefs[3].current?.focus();
    }
  };

  // Handle form submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const otpValue = otp.join("");

    if (otpValue.length !== 4) {
      setError("Please enter all 4 digits");
      return;
    }

    setIsVerifying(true);
    try {
      // Redirect or perform next steps after verification
      const response = await AuthenticationService.authControllerVerifyOtp({
        email,
        otp: otp.join(""),
      });
      loginUser(response.data.user, response.data.accessToken);
    } catch (error) {
      setError("Verification failed. Please try again with the correct code");
    } finally {
      setIsVerifying(false);
    }
  };

  // Handle resend
  const handleResend = async (e: React.FormEvent) => {
    e.preventDefault(); // This prevents page refresh

    try {
      setResendLoading(true);
      await AuthenticationService.authControllerResendOtp("otp", { email });
      toast.success("OTP resent.");
    } catch (error: any) {
      toast.error("Failed to resent OTP ", error?.body?.message);
      console.log("error", error);
    } finally {
      setResendLoading(false);
    }
  };

  // Focus first input on mount
  useEffect(() => {
    inputRefs[0].current?.focus();
  }, []);

  return (
    <div className="flex  absolute z-[999] inset-0 min-h-screen flex-col items-center justify-center p-4 bg-gray-400/30">
      <div className="w-full max-w-md space-y-8 rounded-lg bg-white p-6 shadow-md">
        <div className="space-y-2 text-center">
          <h1 className="text-2xl font-bold text-gray-900">
            {"Verification Required"}
          </h1>
          <p className="text-sm text-gray-600">
            Enter the 4-digit code sent to your device
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="flex flex-col items-center space-y-4">
            <div className="flex justify-center gap-2 md:gap-4">
              {otp.map((digit, index) => (
                <input
                  key={index}
                  ref={inputRefs[index]}
                  type="text"
                  inputMode="numeric"
                  autoComplete="one-time-code"
                  maxLength={1}
                  value={digit}
                  onChange={(e) => handleChange(index, e.target.value)}
                  onKeyDown={(e) => handleKeyDown(index, e)}
                  onPaste={index === 0 ? handlePaste : undefined}
                  className="h-[1.2rem] w-[1.2rem] rounded-md border border-gray-300 text-center text-xl font-semibold md:h-[4rem] md:w-[4rem] focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50"
                  aria-label={`Digit ${index + 1}`}
                />
              ))}
            </div>

            {error && (
              <p className="text-sm text-red-600" role="alert">
                {error}
              </p>
            )}

            {/* {success && (
              <p className="text-sm text-green-600" role="status">
                {success}
              </p>
            )} */}
            <div className="text-sm text-gray-600">
              Didn't receive a code?{" "}
              <button
                type="button"
                disabled={resendLoading}
                onClick={(e) => handleResend(e)}
                className={`text-blue-600 ${
                  resendLoading && "text-gray-600"
                } cursor-pointer hover:underline focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50`}
              >
                {resendLoading ? "Sending..." : "Resend"}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={isVerifying}
            className={`w-full rounded-md cursor-pointer bg-blue-600 py-2 text-white transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50 ${
              isVerifying
                ? "cursor-not-allowed bg-blue-400 text-gray-700"
                : "hover:bg-blue-700"
            }`}
          >
            {isVerifying ? "Verifying..." : "Verify"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default VerifyOtp;
