import api from "~/lib/api";

export function SignInSendOtp(props: { target: string }) {
      const trimed_target = props.target.replaceAll(" ", "");
      const reqBody: Record<string, string> = {};

      const isPhone = !Number.isNaN(Number(trimed_target));

      if (isPhone) reqBody.phone = trimed_target;
      else reqBody.email = trimed_target;

      return api.post("/auth", reqBody);
}

export function SignInVerifyOtp(props: { otp: string; token: string }) {
      return api.put("/auth", props);
}
