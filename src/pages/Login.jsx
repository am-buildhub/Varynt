// src/pages/Login.jsx
import { Link, useNavigate } from "react-router";
import { loginSchema } from "../utils/validation";
import AuthForm from "../components/common/AuthForm";

const initialValues = { email: "", password: "", rememberMe: false };

const fields = [
  { name: "email", label: "Work Email", type: "email", placeholder: "pm@varynt.io", autoComplete: "email" },
  {
    name: "password",
    label: "Password",
    type: "password",
    placeholder: "Enter your password",
    autoComplete: "current-password",
    rightLabel: (
      <Link to="/forgot-password" className="text-sm text-warning hover:underline">
        Forgot password?
      </Link>
    ),
  },
  { name: "rememberMe", type: "checkbox", label: "Keep Me Signed In" },
];

const Login = () => {
  const navigate = useNavigate();

  const handleLogin = async (values, { setStatus }) => {
    setStatus(null);
    const data = { success: true, email: values.email };
    console.log("login success", data); // LATER: save to redux
    navigate("/dashboard");
  };

  return (
    <>
      <h1 className="text-3xl font-bold">Sign in to VarynT</h1>
      <p className="mb-8 mt-2 text-sm text-muted-foreground">
        Enter your credentials to manage flags, rollouts, and experiments
      </p>

      <AuthForm
        initialValues={initialValues}
        validationSchema={loginSchema}
        onSubmit={handleLogin}
        fields={fields}
        submitText="Sign In"
        footer={
          <>
            New to VarynT?{" "}
            <Link to="/register" className="text-success-light hover:underline">
              Create an account
            </Link>
          </>
        }
      >
        <div className="flex items-center gap-3 text-xs text-muted-foreground">
          <span className="h-px flex-1 bg-border" /> OR <span className="h-px flex-1 bg-border" />
        </div>
        <button
          type="button"
          className="w-full rounded-lg border border-border bg-surface px-4 py-2.5 text-sm hover:bg-surface-elevated"
        >
          Continue with Single Sign-On (OIDC / SAML)
        </button>
      </AuthForm>
    </>
  );
};

export default Login;