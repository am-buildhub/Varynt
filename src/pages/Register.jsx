// src/pages/Register.jsx
import { Link, useNavigate } from "react-router";
import { registerSchema } from "../utils/validation";
import AuthForm from "../components/common/AuthForm";

const initialValues = {
  fullName: "",
  email: "",
  organizationName: "",
  workspaceSlug: "",
  password: "",
  confirmPassword: "",
  acceptTerms: false,
};

const fields = [
  { name: "fullName", label: "Full Name", type: "text", placeholder: "Sarah Chen" },
  { name: "email", label: "Work Email", type: "email", placeholder: "sarah.chen@varynt.io" },
  { name: "organizationName", label: "Organization Name", type: "text", placeholder: "Acme Corp", half: true },
  { name: "workspaceSlug", label: "Workspace URL / Slug", type: "text", placeholder: "acme", half: true },
  { name: "password", label: "Password", type: "password", placeholder: "Min 8 characters", half: true },
  { name: "confirmPassword", label: "Confirm Password", type: "password", placeholder: "Repeat password", half: true },
  {
    name: "acceptTerms",
    type: "checkbox",
    label: (
      <>
        I agree to the <a href="#" className="text-success-light hover:underline">Terms</a> and{" "}
        <a href="#" className="text-success-light hover:underline">Privacy Policy</a>.
      </>
    ),
  },
];

const Register = () => {
  const navigate = useNavigate();

  const handleRegister = async (values, { setStatus }) => {
    setStatus(null);
    // eslint-disable-next-line no-unused-vars
    const { confirmPassword, acceptTerms, ...payload } = values;
    const data = { success: true, ...payload };
    console.log("register success", data);
    navigate("/login");
  };

  return (
    <>
      <h1 className="text-2xl font-semibold">Create your VarynT Account</h1>
      <p className="mb-6 mt-1 text-sm text-muted-foreground">
        Get started with feature management and zero-latency experimentation
      </p>

      <AuthForm
        initialValues={initialValues}
        validationSchema={registerSchema}
        onSubmit={handleRegister}
        fields={fields}
        submitText="Create Account & Continue"
        footer={
          <>
            Already have an account?{" "}
            <Link to="/login" className="text-success-light hover:underline">
              Log in
            </Link>
          </>
        }
      />
    </>
  );
};

export default Register;