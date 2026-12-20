import * as React from 'react';
import {
  AlertCircle,
  ArrowUpRight,
  Building2,
  Calendar,
  CheckCircle2,
  Clock,
  FileText,
  Landmark,
  Mail,
  MapPin,
  Phone,
  Send,
  ShieldCheck,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import type { Person } from '@/data/firm';

interface Office {
  readonly city: string;
  readonly lines: readonly string[];
  readonly map: string;
  readonly note: string;
}

interface Props {
  people: readonly Pick<Person, 'slug' | 'name' | 'role' | 'phone'>[];
  firmEmail: string;
  virtualNote: string;
  offices: readonly Office[];
  practiceNames: readonly string[];
}

const errorMessages: Record<string, string> = {
  limit: 'Several messages have already come from your connection, so this one was not sent.',
  invalid: 'Some of the details could not be read, so your message was not sent.',
  unsure: 'We could not confirm that your message was sent.',
  preview: 'This is a preview, so nothing was sent. Messages are sent only from the live website.',
};

const fieldClass =
  'h-12 w-full rounded-sm border border-[#b5c2d1] bg-white px-3.5 text-[15px] leading-normal text-ink shadow-none placeholder:text-slate/70 hover:border-[#8799ae] focus-visible:border-gold-ink focus-visible:ring-gold/35 md:text-[15px]';

const selectTriggerClass =
  'h-12 w-full rounded-sm border border-[#b5c2d1] bg-white px-3.5 text-[15px] leading-normal text-ink shadow-none hover:border-[#8799ae] focus-visible:border-gold-ink focus-visible:ring-gold/35';

const labelClass = 'min-h-5 text-sm font-medium text-ink';

export function ContactChambers({
  people,
  firmEmail,
  virtualNote,
  offices,
  practiceNames,
}: Props) {
  const [name, setName] = React.useState('');
  const [email, setEmail] = React.useState('');
  const [phone, setPhone] = React.useState('');
  const [office, setOffice] = React.useState('Cuttack');
  const [subject, setSubject] = React.useState(practiceNames[0] ?? 'Something else');
  const [date, setDate] = React.useState('');
  const [message, setMessage] = React.useState('');
  const [honeypot, setHoneypot] = React.useState('');

  const [touched, setTouched] = React.useState<Record<string, boolean>>({});
  const [submittedOnce, setSubmittedOnce] = React.useState(false);
  const [submitting, setSubmitting] = React.useState(false);
  const [sent, setSent] = React.useState(false);
  const [serverError, setServerError] = React.useState('');

  const nameInvalid = (submittedOnce || touched.name) && name.trim().length === 0;
  const emailInvalid =
    (submittedOnce || touched.email) && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
  const messageInvalid = (submittedOnce || touched.message) && message.trim().length === 0;

  const formRef = React.useRef<HTMLFormElement>(null);
  const sentRef = React.useRef<HTMLDivElement>(null);

  async function handleSubmit(e: React.SyntheticEvent<HTMLFormElement>) {
    e.preventDefault();
    if (submitting) return;
    setSubmittedOnce(true);
    setServerError('');

    const hasNameError = name.trim().length === 0;
    const hasEmailError = !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
    const hasMessageError = message.trim().length === 0;

    if (hasNameError || hasEmailError || hasMessageError) {
      if (hasNameError) formRef.current?.querySelector<HTMLInputElement>('#name')?.focus();
      else if (hasEmailError) formRef.current?.querySelector<HTMLInputElement>('#email')?.focus();
      else formRef.current?.querySelector<HTMLTextAreaElement>('#message')?.focus();
      return;
    }

    setSubmitting(true);
    let err = 'unsure';
    try {
      if (import.meta.env.DEV) {
        err = 'preview';
      } else {
        const body = new FormData();
        body.set('name', name.trim());
        body.set('email', email.trim());
        body.set('phone', phone.trim());
        body.set('office', office);
        body.set('subject', subject);
        body.set('date', date);
        body.set('message', message.trim());
        body.set('company_site', honeypot);

        const res = await fetch('/enquiry.php', {
          method: 'POST',
          body,
          headers: { Accept: 'application/json' },
          signal: AbortSignal.timeout(45000),
        });
        err = res.headers.get('content-type')?.includes('json')
          ? ((await res.json()).error ?? '')
          : 'server';
      }
    } catch {
      err = 'unsure';
    }

    setSubmitting(false);

    if (err) {
      setServerError(errorMessages[err] ?? 'Your message was not sent.');
      return;
    }

    setSent(true);
    setName('');
    setEmail('');
    setPhone('');
    setDate('');
    setMessage('');
    setTouched({});
    setSubmittedOnce(false);
    requestAnimationFrame(() => sentRef.current?.focus());
  }

  return (
    <>
      <section className="light">
        <div className="wrap grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Direct Chambers + Concise Guidance */}
          <div className="flex h-full flex-col justify-between gap-5 lg:col-span-5">
            <div className="flex flex-col gap-5">
              <h2 className="font-serif text-3xl leading-tight text-ink sm:text-[2.125rem]">
                Direct contact
              </h2>

              <div className="flex flex-col gap-2.5">
                {people.map((person) => (
                  <div
                    key={person.slug}
                    className="flex flex-wrap items-center justify-between gap-3 rounded-sm border border-line/60 bg-paper px-4 py-3.5 transition-colors hover:border-gold/50"
                  >
                    <div className="flex items-center gap-3.5">
                      <div className="flex size-10 shrink-0 items-center justify-center rounded-sm bg-navy-900 text-gold-light">
                        <Phone className="size-4" />
                      </div>
                      <div className="flex flex-col">
                        <a
                          href={`/people/${person.slug}/`}
                          className="font-serif text-lg leading-snug text-ink transition-colors hover:text-gold-ink"
                        >
                          {person.name}
                        </a>
                        <span className="text-xs font-medium text-slate">{person.role}</span>
                      </div>
                    </div>
                    <a
                      href={`tel:${person.phone.replaceAll(' ', '')}`}
                      className="inline-flex items-center gap-1.5 rounded-sm border border-line/80 bg-white px-3 py-1.5 text-sm font-medium text-ink tabular-nums transition-colors hover:border-navy-900 hover:bg-navy-900 hover:text-gold-light"
                    >
                      {person.phone}
                      <ArrowUpRight className="size-3.5 text-gold-ink" />
                    </a>
                  </div>
                ))}

                <div className="flex flex-wrap items-center justify-between gap-3 rounded-sm border border-line/60 bg-paper px-4 py-3.5 transition-colors hover:border-gold/50">
                  <div className="flex items-center gap-3.5">
                    <div className="flex size-10 shrink-0 items-center justify-center rounded-sm bg-navy-900 text-gold-light">
                      <Mail className="size-4" />
                    </div>
                    <div className="flex flex-col">
                      <span className="font-serif text-lg leading-snug text-ink">Chambers email</span>
                      <span className="text-xs font-medium text-slate">General enquiries</span>
                    </div>
                  </div>
                  <a
                    href={`mailto:${firmEmail}`}
                    className="inline-flex items-center gap-1.5 rounded-sm border border-line/80 bg-white px-3 py-1.5 text-sm font-medium text-ink transition-colors hover:border-navy-900 hover:bg-navy-900 hover:text-gold-light"
                  >
                    {firmEmail}
                    <ArrowUpRight className="size-3.5 text-gold-ink" />
                  </a>
                </div>
              </div>
            </div>

            <Card className="gap-3.5 rounded-sm border-0 bg-navy-900 py-5 text-on-navy shadow-none">
              <CardHeader className="gap-1 px-6">
                <div className="flex items-center gap-2.5 text-gold-light">
                  <ShieldCheck className="size-4 shrink-0" />
                  <CardTitle className="font-serif text-xl font-normal text-white">
                    Before you write
                  </CardTitle>
                </div>
              </CardHeader>
              <CardContent className="flex flex-col gap-3 px-6 text-sm leading-relaxed text-on-navy">
                <div className="flex items-start gap-2.5">
                  <Calendar className="mt-0.5 size-4 shrink-0 text-gold-light" />
                  <p>
                    Mention the forum or authority involved and the date of any notice or order.
                  </p>
                </div>
                <div className="flex items-start gap-2.5">
                  <ShieldCheck className="mt-0.5 size-4 shrink-0 text-gold-light" />
                  <p>Hold confidential papers until we confirm there is no conflict of interest.</p>
                </div>
              </CardContent>
              <CardFooter className="px-6 pt-1">
                <a
                  href="/time-limits/"
                  className="inline-flex items-center gap-2 text-sm font-medium text-gold-light transition-colors hover:text-white"
                >
                  <Clock className="size-4" />
                  Check statutory time limits
                  <ArrowUpRight className="size-4" />
                </a>
              </CardFooter>
            </Card>
          </div>

          {/* Right Column: Equal-Height Enquiry Card */}
          <div className="flex h-full lg:col-span-7">
            <Card className="flex h-full w-full flex-col justify-between gap-6 rounded-sm border border-line/70 bg-paper py-7 shadow-none sm:py-8">
              <CardHeader className="gap-2 px-6 sm:px-8">
                <div className="flex items-center gap-3">
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-sm bg-navy-900 text-gold-light">
                    <FileText className="size-4" />
                  </div>
                  <CardTitle className="font-serif text-2xl font-normal text-ink sm:text-[2rem]">
                    Write to the Chambers
                  </CardTitle>
                </div>
                <CardDescription className="text-[15px] leading-relaxed text-slate">
                  Messages go by email to the Chambers. Leave out confidential details, as writing
                  does not create a client relationship.
                </CardDescription>
              </CardHeader>

              <CardContent className="flex flex-1 flex-col px-6 sm:px-8">
                {sent ? (
                  <div
                    ref={sentRef}
                    id="sent"
                    tabIndex={-1}
                    role="status"
                    className="flex flex-1 flex-col justify-center gap-4 rounded-sm border border-line/70 bg-white p-6 focus-visible:outline-2 focus-visible:outline-gold-ink sm:p-8"
                  >
                    <div className="flex items-center gap-3 text-navy-900">
                      <div className="flex size-10 shrink-0 items-center justify-center rounded-sm bg-navy-900 text-gold-light">
                        <CheckCircle2 className="size-5" />
                      </div>
                      <h3 className="font-serif text-2xl font-normal text-ink">
                        Your message has been sent
                      </h3>
                    </div>
                    <p className="text-base leading-relaxed text-slate">
                      It is now with the Chambers. If a time limit is close, please also telephone,
                      since an email may not be read the same day.
                    </p>
                    <div>
                      <Button
                        type="button"
                        variant="outline"
                        className="rounded-sm border-border bg-paper text-ink hover:bg-navy-900 hover:text-gold-light"
                        onClick={() => setSent(false)}
                      >
                        Send another enquiry
                      </Button>
                    </div>
                  </div>
                ) : (
                  <form
                    ref={formRef}
                    id="chambers-enquiry"
                    action="/enquiry.php"
                    method="post"
                    noValidate
                    onSubmit={handleSubmit}
                    className="flex flex-1 flex-col justify-between gap-5"
                  >
                    <FieldGroup className="gap-4">
                      <div className="grid grid-cols-1 items-start gap-4 sm:grid-cols-2">
                        <Field className="gap-2" data-invalid={nameInvalid || undefined}>
                          <FieldLabel htmlFor="name" className={labelClass}>
                            Full name
                          </FieldLabel>
                          <Input
                            id="name"
                            name="name"
                            maxLength={120}
                            autoComplete="name"
                            placeholder="Your full name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            onBlur={() => setTouched((t) => ({ ...t, name: true }))}
                            aria-invalid={nameInvalid || undefined}
                            required
                            className={fieldClass}
                          />
                          {nameInvalid && (
                            <FieldError className="text-xs text-destructive">
                              Enter your name.
                            </FieldError>
                          )}
                        </Field>

                        <Field className="gap-2" data-invalid={emailInvalid || undefined}>
                          <FieldLabel htmlFor="email" className={labelClass}>
                            Email
                          </FieldLabel>
                          <Input
                            id="email"
                            name="email"
                            type="email"
                            maxLength={200}
                            autoComplete="email"
                            placeholder="name@example.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            onBlur={() => setTouched((t) => ({ ...t, email: true }))}
                            aria-invalid={emailInvalid || undefined}
                            required
                            className={fieldClass}
                          />
                          {emailInvalid && (
                            <FieldError className="text-xs text-destructive">
                              Enter a valid email address.
                            </FieldError>
                          )}
                        </Field>

                        <Field className="gap-2">
                          <FieldLabel
                            htmlFor="phone"
                            className={`${labelClass} flex w-full items-baseline justify-between`}
                          >
                            <span>Telephone</span>
                            <span className="text-xs font-normal text-slate">Optional</span>
                          </FieldLabel>
                          <Input
                            id="phone"
                            name="phone"
                            type="tel"
                            maxLength={40}
                            autoComplete="tel"
                            placeholder="+91"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            className={fieldClass}
                          />
                        </Field>

                        <Field className="gap-2">
                          <FieldLabel htmlFor="office" className={labelClass}>
                            Preferred office
                          </FieldLabel>
                          <Select name="office" value={office} onValueChange={setOffice}>
                            <SelectTrigger id="office" className={selectTriggerClass}>
                              <SelectValue placeholder="Select an office" />
                            </SelectTrigger>
                            <SelectContent className="rounded-sm border-border bg-white text-ink">
                              <SelectGroup>
                                <SelectItem value="Cuttack">Cuttack</SelectItem>
                                <SelectItem value="Rourkela">Rourkela</SelectItem>
                                <SelectItem value="Online">Online</SelectItem>
                              </SelectGroup>
                            </SelectContent>
                          </Select>
                        </Field>

                        <Field className="gap-2">
                          <FieldLabel htmlFor="subject" className={labelClass}>
                            Subject
                          </FieldLabel>
                          <Select name="subject" value={subject} onValueChange={setSubject}>
                            <SelectTrigger id="subject" className={selectTriggerClass}>
                              <SelectValue placeholder="Select a practice area" />
                            </SelectTrigger>
                            <SelectContent className="rounded-sm border-border bg-white text-ink">
                              <SelectGroup>
                                {practiceNames.map((item) => (
                                  <SelectItem key={item} value={item}>
                                    {item}
                                  </SelectItem>
                                ))}
                                <SelectItem value="Something else">Something else</SelectItem>
                              </SelectGroup>
                            </SelectContent>
                          </Select>
                        </Field>

                        <Field className="gap-2">
                          <FieldLabel
                            htmlFor="date"
                            className={`${labelClass} flex w-full items-baseline justify-between`}
                          >
                            <span>Date of notice or order</span>
                            <span className="text-xs font-normal text-slate">Optional</span>
                          </FieldLabel>
                          <Input
                            id="date"
                            name="date"
                            type="date"
                            value={date}
                            onChange={(e) => setDate(e.target.value)}
                            className={fieldClass}
                          />
                        </Field>
                      </div>

                      <Field className="gap-2" data-invalid={messageInvalid || undefined}>
                        <FieldLabel htmlFor="message" className={labelClass}>
                          Outline of the matter
                        </FieldLabel>
                        <Textarea
                          id="message"
                          name="message"
                          maxLength={1500}
                          placeholder="Briefly state the nature of the matter, the forum or authority, and any approaching date."
                          value={message}
                          onChange={(e) => setMessage(e.target.value)}
                          onBlur={() => setTouched((t) => ({ ...t, message: true }))}
                          aria-invalid={messageInvalid || undefined}
                          required
                          className="min-h-36 w-full rounded-sm border border-[#b5c2d1] bg-white px-3.5 py-3 text-[15px] leading-relaxed text-ink shadow-none placeholder:text-slate/70 hover:border-[#8799ae] focus-visible:border-gold-ink focus-visible:ring-gold/35 md:text-[15px]"
                        />
                        {messageInvalid && (
                          <FieldError className="text-xs text-destructive">
                            Write a line or two about the matter.
                          </FieldError>
                        )}
                      </Field>
                    </FieldGroup>

                    <div className="trap" aria-hidden="true">
                      <label htmlFor="company_site">Leave this box empty</label>
                      <input
                        id="company_site"
                        name="company_site"
                        tabIndex={-1}
                        autoComplete="off"
                        value={honeypot}
                        onChange={(e) => setHoneypot(e.target.value)}
                      />
                    </div>

                    {serverError && (
                      <div
                        id="unsent"
                        role="alert"
                        className="flex items-start gap-3 rounded-sm border border-destructive/30 bg-white p-4 text-sm text-destructive"
                      >
                        <AlertCircle className="mt-0.5 size-4 shrink-0" />
                        <p>
                          <span data-why>{serverError}</span> Please telephone, or write to{' '}
                          <a className="link" href={`mailto:${firmEmail}`}>
                            {firmEmail}
                          </a>
                          .
                        </p>
                      </div>
                    )}

                    <div className="flex flex-col justify-between gap-4 pt-1 sm:flex-row sm:items-center">
                      <p className="max-w-md text-sm leading-relaxed text-slate">
                        Used only to reply and check for conflicts. See the{' '}
                        <a className="link" href="/privacy/">
                          privacy page
                        </a>
                        .
                      </p>
                      <Button
                        type="submit"
                        disabled={submitting}
                        className="h-12 shrink-0 rounded-sm border border-gold bg-gold px-7 text-base font-medium text-navy-950 shadow-none transition-colors hover:bg-gold-light"
                      >
                        <Send data-icon="inline-start" />
                        {submitting ? 'Sending...' : 'Send message'}
                      </Button>
                    </div>
                  </form>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="navy" aria-labelledby="h-offices">
        <div className="wrap flex flex-col gap-10">
          <div className="grid grid-cols-1 items-end gap-4 lg:grid-cols-12 lg:gap-12">
            <h2 id="h-offices" className="font-serif text-4xl text-white sm:text-5xl lg:col-span-5">
              Offices
            </h2>
            <p className="text-lg leading-relaxed text-on-navy lg:col-span-7">{virtualNote}</p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
            {offices.map((officeItem, index) => (
              <Card
                key={officeItem.city}
                className="justify-between gap-6 rounded-sm border border-gold/20 bg-navy-800/45 py-8 text-on-navy shadow-none"
              >
                <CardHeader className="gap-4 px-7 sm:px-9">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex size-11 shrink-0 items-center justify-center rounded-sm bg-navy-950 text-gold-light">
                      {index === 0 ? (
                        <Landmark className="size-5" />
                      ) : (
                        <Building2 className="size-5" />
                      )}
                    </div>
                    <Badge
                      variant="outline"
                      className="rounded-sm border-gold/30 bg-navy-950/60 px-3 py-1 text-xs font-medium text-gold-light"
                    >
                      {index === 0 ? 'High Court & Tribunals' : 'Founding Chambers · Est. 1992'}
                    </Badge>
                  </div>
                  <CardTitle className="font-serif text-3xl font-normal text-white sm:text-4xl">
                    {officeItem.city}
                  </CardTitle>
                </CardHeader>

                <CardContent className="flex flex-col gap-5 px-7 sm:px-9">
                  <div className="flex items-start gap-3 text-white">
                    <MapPin className="mt-1 size-4 shrink-0 text-gold-light" />
                    <address className="not-italic leading-relaxed">
                      {officeItem.lines.map((line) => (
                        <React.Fragment key={line}>
                          {line}
                          <br />
                        </React.Fragment>
                      ))}
                    </address>
                  </div>
                  <p className="text-base leading-relaxed text-on-navy">{officeItem.note}</p>
                </CardContent>

                <CardFooter className="px-7 pt-2 sm:px-9">
                  <a
                    href={officeItem.map}
                    rel="noopener"
                    className="inline-flex items-center gap-2 text-base font-medium text-gold-light transition-colors hover:text-white"
                  >
                    Open in Google Maps
                    <ArrowUpRight className="size-4" />
                  </a>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
