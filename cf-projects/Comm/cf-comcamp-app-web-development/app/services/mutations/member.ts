import api from "~/lib/api";

export async function EmailSendOtp(props: { newEmail: string }) {
      const res = await api.post("/me/email", { new_email: props.newEmail });
      return res.data as { token: string };
}

export async function EmailVerifyOtp(props: { otp: string; token: string }) {
      return (await api.put("/me/email", { otp: props.otp, token: props.token })).data;
}

export async function UpdatePhoneSendOtp(props: { newPhone: string }) {
      const res = await api.post("/me/phone", { new_phone: props.newPhone });
      return res.data as { token: string };
}

export async function UpdatePhoneVerifyOtp(props: { otp: string; token: string }) {
      return (await api.put("/me/phone", { otp: props.otp, token: props.token })).data;
}

export async function UpdateMemberDetails(props: { name?: string; bio?: string }) {
      const reqBody: Record<string, string> = {};

      if (props.name !== undefined) {
            reqBody.name = props.name;
      }
      if (props.bio !== undefined) {
            reqBody.bio = props.bio;
      }

      const res = await api.put("/me", reqBody);
      return res.data as { message: string };
}

export async function UpdateProfileImage(props: { formData: FormData }) {
      const res = await api.put("/me/avatar", props.formData, {
            headers: {
                  "Content-Type": "multipart/form-data",
            },
      });
      return res.data as { message: string };
}

export async function UploadBanner(props: { formData: FormData }) {
      const res = await api.put("/me/banner", props.formData, {
            headers: {
                  "Content-Type": "multipart/form-data",
            },
      });
      return res.data as { message: string };
}

export async function OnboardingMember(formData: FormData) {
      const res = await api.put("/onboarding", formData);
      return res.data as { message: string };
}

export async function RemoveProfile() {
      const res = await api.delete("/me/avatar");
      return res.data;
}

export async function RemoveBanner() {
      const res = await api.delete("/me/banner");
      return res.data;
}

export async function SendPushSubscription(subscription: PushSubscription) {
      const res = await api.post("/me/subscription", subscription);
}
