import { useState } from "react";
import { ErrorMessage, Field, Form, Formik } from "formik";
import { Eye, EyeOff } from "lucide-react";

const AuthForm = ({
  initialValues,
  validationSchema,
  onSubmit,
  fields,
  submitText,
  children, 
  footer,
}) => {
  const [visible, setVisible] = useState({});
  const toggle = (name) => setVisible((v) => ({ ...v, [name]: !v[name] }));

  return (
    <Formik
      initialValues={initialValues}
      validationSchema={validationSchema}
      onSubmit={onSubmit}
    >
      {({ isSubmitting, status, errors, touched }) => (
        <Form noValidate className="space-y-5">
          {/* API error shows here later */}
          {status?.error && (
            <div className="rounded-lg border border-destructive/40 bg-destructive/10 px-3 py-2 text-sm text-destructive-light">
              {status.error}
            </div>
          )}

          <div className="grid grid-cols-2 gap-4">
            {fields.map((f) => {
              if (f.type === "checkbox") {
                return (
                  <div key={f.name} className="col-span-2">
                    <label className="flex cursor-pointer items-center gap-2 text-sm text-muted-foreground">
                      <Field type="checkbox" name={f.name} className="h-4 w-4 accent-success" />
                      <span>{f.label}</span>
                    </label>
                    <ErrorMessage
                      name={f.name}
                      component="p"
                      className="mt-1 text-xs text-destructive-light"
                    />
                  </div>
                );
              }

              const isPassword = f.type === "password";
              const hasError = touched[f.name] && errors[f.name];

              return (
                <div key={f.name} className={f.half ? "col-span-2 sm:col-span-1" : "col-span-2"}>
                  <div className="mb-1.5 flex items-center justify-between">
                    <label htmlFor={f.name} className="text-sm font-medium">
                      {f.label}
                    </label>
                    {f.rightLabel}
                  </div>

                  <div className="relative">
                    <Field
                      id={f.name}
                      name={f.name}
                      type={isPassword && visible[f.name] ? "text" : f.type}
                      placeholder={f.placeholder}
                      autoComplete={f.autoComplete}
                      className={`w-full rounded-lg border bg-surface px-3 py-2.5 text-sm text-foreground outline-none placeholder:text-muted-foreground focus:border-success-light focus:ring-1 focus:ring-success-light ${
                        hasError ? "border-destructive" : "border-border"
                      } ${isPassword ? "pr-10" : ""}`}
                    />
                    {isPassword && (
                      <button
                        type="button"
                        onClick={() => toggle(f.name)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                      >
                        {visible[f.name] ? <EyeOff size={16} /> : <Eye size={16} />}
                      </button>
                    )}
                  </div>

                  <ErrorMessage
                    name={f.name}
                    component="p"
                    className="mt-1 text-xs text-destructive-light"
                  />
                </div>
              );
            })}
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full rounded-lg bg-success px-4 py-2.5 text-sm font-medium text-success-foreground transition-colors hover:bg-success-hover disabled:opacity-60"
          >
            {isSubmitting ? "Please wait..." : submitText}
          </button>

          {children}

          {footer && <div className="text-center text-sm text-muted-foreground">{footer}</div>}
        </Form>
      )}
    </Formik>
  );
};

export default AuthForm;