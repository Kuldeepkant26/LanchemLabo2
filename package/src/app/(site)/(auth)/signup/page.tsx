import { Metadata } from "next";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
  title:
    "Sign Up | Studiova",
};

const SignupPage = () => {
  redirect("/");
};

export default SignupPage;
