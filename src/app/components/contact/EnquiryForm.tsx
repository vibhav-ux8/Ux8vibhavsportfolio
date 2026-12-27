import { useRef, useState, type FormEvent, type ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { ENGAGEMENTS } from "../../data/homeContent";
import { TEXT_LINK } from "../links";

export const CONTACT_EMAIL = "vibhav.ux8@gmail.com";

const EMPTY = { name: "", email: "", organisation: "", nature: "", message: "" };
type Field = keyof typeof EMPTY;

function check(values: typeof EMPTY): Partial<Record<Field, string>> {
  const errors: Partial<Record<Field, string>> = {};
  if (!values.name.trim()) errors.name = "Enter your name";
  if (!values.email.trim()) errors.email = "Enter your email address";
  else if (!/^\S+@\S+\.\S+$/.test(values.email.trim())) errors.email = "Enter an email address in the form name@example.com";
  if (!values.message.trim()) errors.message = "Write a message";
  return errors;
}

const CONTROL =
  "block w-full min-h-12 bg-transparent border-0 border-b border-foreground/50 rounded-none px-0 py-2.5 text-[19px] leading-[1.5] text-foreground outline-none transition-colors duration-300 hover:border-foreground focus-visible:border-foreground focus-visible:shadow-[0_2px_0_0_var(--foreground)] aria-[invalid=true]:border-destructive";

/**
 * Prepares an email in the visitor's own email app. The site sends nothing and
 * keeps nothing, so the page never says that a message has been sent.
 */
export function EnquiryForm() {
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [opened, setOpened] = useState(false);
  const [copied, setCopied] = useState<"copied" | "failed" | null>(null);
  const form = useRef<HTMLFormElement>(null);

  const name = values.name.trim();
  const subject = `${values.nature || "Enquiry"}, from ${name}`;
  const body = [values.message.trim(), "", name, values.organisation.trim(), values.email.trim()].filter((line, i) => i === 1 || line).join("\n");
  // Email apps expect CRLF line breaks in mailto links (RFC 6068).
  const encodedBody = encodeURIComponent(body.replace(/\r?\n/g, "\r\n"));
  const mailto = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodedBody}`;
  const gmail = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(CONTACT_EMAIL)}&su=${encodeURIComponent(subject)}&body=${encodedBody}`;

  const change = (field: Field, value: string) => {
    setOpened(false);
    setCopied(null);
    setValues((v) => ({ ...v, [field]: value }));
    if (errors[field]) setErrors((e) => ({ ...e, [field]: undefined }));
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const found = check(values);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      form.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    setOpened(true);
    window.location.href = mailto;
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(`To: ${CONTACT_EMAIL}\nSubject: ${subject}\n\n${body}`);
      setCopied("copied");
    } catch {
      setCopied("failed");
    }
  };

  const control = (field: Field, required = false) => ({
    id: field,
    name: field,
    value: values[field],
    onChange: (e: { target: { value: string } }) => change(field, e.target.value),
    "aria-required": required || undefined,
    "aria-invalid": errors[field] ? true : undefined,
    "aria-describedby": errors[field] ? `${field}-error` : undefined,
    className: CONTROL,
  });

  return (
    <div>
      <form ref={form} onSubmit={submit} noValidate aria-describedby="form-note" className="grid sm:grid-cols-2 gap-x-8 gap-y-8">
        <Row field="name" label="Name" error={errors.name}><input type="text" autoComplete="name" {...control("name", true)} /></Row>
        <Row field="email" label="Email" error={errors.email}><input type="email" autoComplete="email" {...control("email", true)} /></Row>
        <Row field="organisation" label="Organisation" optional><input type="text" autoComplete="organization" {...control("organisation")} /></Row>
        <Row field="nature" label="Nature of enquiry" optional>
          <select {...control("nature")} className={`${CONTROL} cursor-pointer [&>option]:bg-background [&>option]:text-foreground`}>
            <option value="">Not specified</option>
            {ENGAGEMENTS.map((e) => <option key={e}>{e}</option>)}
            <option>Something else</option>
          </select>
        </Row>
        <Row field="message" label="Message" error={errors.message} wide><textarea rows={6} {...control("message", true)} className={`${CONTROL} resize-y`} /></Row>

        <div className="sm:col-span-2 flex flex-col lg:flex-row lg:items-center gap-x-8 gap-y-5">
          <button type="submit" className="group shrink-0 self-start inline-flex items-center gap-3 min-h-14 px-7 bg-foreground text-background text-[18px] font-medium rounded-lg transition-opacity duration-500 hover:opacity-85 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground">
            Open draft in email
            <ArrowRight aria-hidden size={19} strokeWidth={1.6} className="transition-transform duration-500 group-hover:translate-x-1 motion-reduce:transition-none" />
          </button>
          <p id="form-note" className="text-[16px] leading-[1.55] text-muted-foreground max-w-[44ch]">
            This opens your own email app with the message written out. Nothing is sent until you press send there, and this site keeps no copy.
          </p>
        </div>
      </form>

      <div role="status">
        {opened && (
          <div className="mt-9 border-t border-foreground pt-5 text-[17px] leading-[1.6]">
            <p className="font-medium">Look for the draft in your email app and send it from there.</p>
            <p className="mt-1 text-foreground/80">
              If nothing opened, <a href={gmail} target="_blank" rel="noopener noreferrer" className={TEXT_LINK}>open the draft in Gmail</a>, <button type="button" onClick={copy} className={`font-normal ${TEXT_LINK}`}>copy the message</button>, or write to <a href={`mailto:${CONTACT_EMAIL}`} className={TEXT_LINK}>{CONTACT_EMAIL}</a>.
            </p>
            {copied && <p className="mt-2">{copied === "copied" ? "Message copied." : "Your browser blocked copying. Please write to the address above."}</p>}
          </div>
        )}
      </div>
    </div>
  );
}

function Row({ field, label, optional, error, wide, children }: { field: Field; label: string; optional?: boolean; error?: string; wide?: boolean; children: ReactNode }) {
  return (
    <div className={wide ? "sm:col-span-2" : ""}>
      <label htmlFor={field} className="block text-[16px] font-medium">
        {label}{optional && <span className="font-normal text-muted-foreground"> (optional)</span>}
      </label>
      {children}
      {error && <p id={`${field}-error`} className="mt-2 text-[16px] text-destructive">{error}</p>}
    </div>
  );
}
