import React, { useRef, useState } from "react";
import "./App.css";

type FormData = {
  fullName: string;
  age: string;
  subscribed: boolean;
};

type Errors = {
  fullName?: string;
  age?: string;
};

export default function App() {
  const [form, setForm] = useState<FormData>({
    fullName: "",
    age: "",
    subscribed: false,
  });

  const nicknameRef = useRef<HTMLInputElement | null>(null);
  const fileRef = useRef<HTMLInputElement | null>(null);

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const { name, type, value, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  }

  const errors: Errors = {};
  if (!form.fullName.trim()) errors.fullName = "Full name is required";
  const ageNum = Number(form.age);
  if (form.age === "") errors.age = "Age is required";
  else if (!Number.isFinite(ageNum) || ageNum < 0 || ageNum > 120)
    errors.age = "Enter a valid age (0–120)";

  const isValid = Object.keys(errors).length === 0;
  const [submitted, setSubmitted] = useState<Record<string, unknown> | null>(null);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const nickname = nicknameRef.current?.value || "";
    const file = fileRef.current?.files?.[0] || null;

    const payload = {
      ...form,
      nickname,
      fileName: file ? file.name : null,
      submittedAt: new Date().toISOString(),
    };

    console.log("Submitted data:", payload);
    setSubmitted(payload);
  }

  return (
    <div className="wrapper">
      <h1 className="title">Forms in React</h1>

       

      <section className="card">
        <h2 className="h2">Mini-Project: Profile Form</h2>
        <p className="muted">
          Controlled: <em>fullName</em>, <em>age</em>, <em>subscribed</em>. 
          Uncontrolled: <em>nickname</em>, <em>avatar</em>.
        </p>

        <form onSubmit={handleSubmit} noValidate className="form">
          <label className="label">
            Full Name
            <input
              type="text"
              name="fullName"
              value={form.fullName}
              onChange={handleChange}
              placeholder="Ada Lovelace"
              className="input"
            />
            {errors.fullName && <span className="error">{errors.fullName}</span>}
          </label>

          <label className="label">
            Age
            <input
              type="number"
              name="age"
              value={form.age}
              onChange={handleChange}
              placeholder="31"
              min={0}
              max={120}
              className="input"
            />
            {errors.age && <span className="error">{errors.age}</span>}
          </label>

          <label className="label inline">
            <input
              type="checkbox"
              name="subscribed"
              checked={form.subscribed}
              onChange={handleChange}
            />
            Subscribe to newsletter
          </label>

          <hr className="hr" />

          <label className="label">
            Nickname (uncontrolled)
            <input
              type="text"
              defaultValue="rockstar"
              ref={nicknameRef}
              placeholder="e.g., code-ninja"
              className="input"
            />
          </label>

          <label className="label">
            Avatar (file, uncontrolled)
            <input type="file" ref={fileRef} />
          </label>

          <button type="submit" disabled={!isValid} className="button">
            {isValid ? "Submit" : "Fix errors to submit"}
          </button>
        </form>
      </section>

      {submitted && (
        <section className="card">
          <h2 className="h2">Submitted Data</h2>
          <pre className="pre">{JSON.stringify(submitted, null, 2)}</pre>
        </section>
      )}

      
    </div>
  );
}
