"use client";

import { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { Button, FieldError, Input, Label, TextArea, TextField } from "@heroui/react";

export default function ContactDemoForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    const nextErrors = {};
    if (!name.trim()) nextErrors.name = "Enter your name.";
    if (!email.trim() || !email.includes("@")) {
      nextErrors.email = "Enter a sample email address (e.g. name@example.com).";
    }
    if (!message.trim()) nextErrors.message = "Enter a brief question or feedback.";

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setSent(true);
  }

  if (sent) {
    return (
      <div
        role="status"
        className="rounded-xl border border-[#287A52]/40 bg-white p-6 space-y-3"
      >
        <div className="flex items-center gap-2 text-[#287A52] font-semibold">
          <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
          <span>Demo inquiry recorded locally</span>
        </div>
        <p className="text-sm text-[#52525B] leading-relaxed">
          This is a prototype. No email or message was transmitted to any server.
        </p>
        <Button
          type="button"
          variant="outline"
          onPress={() => {
            setName("");
            setEmail("");
            setMessage("");
            setSent(false);
          }}
          className="min-h-10 rounded-md border border-[#E7E2DE] bg-white px-4 text-sm font-medium text-[#202124]"
        >
          Reset demo form
        </Button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-xl border border-[#E7E2DE] bg-white p-5 sm:p-6 space-y-4"
    >
      <h2 className="text-lg font-semibold text-[#202124]">
        Send prototype feedback (demo only)
      </h2>
      <p className="text-xs text-[#71717A]">
        Validates locally in your browser without sending any email.
      </p>

      <TextField fullWidth isRequired isInvalid={Boolean(errors.name)}>
        <Label className="text-sm font-medium text-[#202124]">
          Your name <span className="text-[#C62828]">*</span>
        </Label>
        <Input
          value={name}
          onChange={(e) => {
            setName(e.target.value);
            if (errors.name) setErrors((p) => ({ ...p, name: "" }));
          }}
          placeholder="e.g. Ayesha Rahman (Sample)"
          className="mt-1.5 min-h-11 border border-[#E7E2DE] bg-white px-3 text-base"
        />
        {errors.name ? (
          <FieldError className="mt-1 text-xs text-[#B42318]">
            {errors.name}
          </FieldError>
        ) : null}
      </TextField>

      <TextField fullWidth isRequired isInvalid={Boolean(errors.email)}>
        <Label className="text-sm font-medium text-[#202124]">
          Email address <span className="text-[#C62828]">*</span>
        </Label>
        <Input
          type="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (errors.email) setErrors((p) => ({ ...p, email: "" }));
          }}
          placeholder="e.g. reader@example.com"
          className="mt-1.5 min-h-11 border border-[#E7E2DE] bg-white px-3 text-base"
        />
        {errors.email ? (
          <FieldError className="mt-1 text-xs text-[#B42318]">
            {errors.email}
          </FieldError>
        ) : null}
      </TextField>

      <TextField fullWidth isRequired isInvalid={Boolean(errors.message)}>
        <Label className="text-sm font-medium text-[#202124]">
          Message <span className="text-[#C62828]">*</span>
        </Label>
        <TextArea
          rows={4}
          value={message}
          onChange={(e) => {
            setMessage(e.target.value);
            if (errors.message) setErrors((p) => ({ ...p, message: "" }));
          }}
          placeholder="Questions or suggestions about the BloodLink prototype..."
          className="mt-1.5 border border-[#E7E2DE] bg-white p-3 text-base"
        />
        {errors.message ? (
          <FieldError className="mt-1 text-xs text-[#B42318]">
            {errors.message}
          </FieldError>
        ) : null}
      </TextField>

      <Button
        type="submit"
        variant="primary"
        className="min-h-11 rounded-md bg-[#C62828] px-5 text-sm font-semibold text-white hover:bg-[#A61F24]"
      >
        Submit demo feedback
      </Button>
    </form>
  );
}
