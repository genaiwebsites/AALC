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
  Scale,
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
  limit: 'Several enquiries have already come from your connection, so this one was not sent.',
  invalid: 'Some of the details could not be read, so your enquiry was not sent.',
  unsure: 'We could not confirm that your enquiry was sent.',
  preview: 'This is a preview, so nothing was sent. Enquiries are sent only from the live website.',
};

const fieldClass =
  'h-11 w-full rounded-sm border border-[#9aabbf] bg-white px-3 text-base leading-normal text-ink shadow-none placeholder:text-[#576a82] hover:border-[#6d8199] focus-visible:border-gold-ink focus-visible:ring-gold/35 md:text-[15px]';

const selectTriggerClass =
  'h-11 w-full rounded-sm border border-[#9aabbf] bg-white px-3 text-base leading-normal text-ink shadow-none hover:border-[#6d8199] focus-visible:border-gold-ink focus-visible:ring-gold/35 md:text-[15px]';

const labelClass = 'min-h-5 text-[14px] font-medium text-ink sm:text-[13.5px]';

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
      setServerError(errorMessages[err] ?? 'Your enquiry was not sent.');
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
      <section className="light contact-brief">
        <div className="wrap grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Left Column: One Unified Navy Counsel & Chambers Card */}
          <div className="flex h-full lg:col-span-5">
            <Card className="flex h-full w-full flex-col justify-between gap-4 rounded-sm border border-gold/20 bg-navy-900 py-5 text-on-navy shadow-none sm:py-6">
              <CardHeader className="gap-1.5 px-6 sm:px-7">
                <div className="flex items-center gap-2.5">
                  <div className="flex size-9 shrink-0 items-center justify-center rounded-sm bg-navy-950 text-gold-light">
                    <Scale className="size-4" aria-hidden="true" />
                  </div>
                  <h2 className="font-serif text-2xl font-normal text-white sm:text-[1.7rem]">
                    Speak with Counsel
                  </h2>
                </div>
                <CardDescription className="text-sm leading-snug text-on-navy">
                  Direct chambers lines for partners and registry correspondence.
                </CardDescription>
              </CardHeader>

              <CardContent className="flex flex-1 flex-col justify-between gap-4 px-6 sm:px-7">
                <div className="divide-y divide-gold/15">
                  {people.map((person) => (
                    <div
                      key={person.slug}
                      className="grid grid-cols-1 gap-1 py-2.5 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center sm:gap-4"
                    >
                      <div className="flex items-start gap-2.5">
                        <Phone className="mt-1 size-3.5 shrink-0 text-gold-light/85" aria-hidden="true" />
                        <div className="min-w-0">
                          <a
                            href={`/people/${person.slug}/`}
                            className="inline-flex min-h-11 items-center font-serif text-base leading-snug text-white transition-colors hover:text-gold-light sm:min-h-0"
                          >
                            {person.name}
                          </a>
                          <span className="block text-[13px] font-medium tracking-wide text-gold-light/90">
                            {person.role}
                          </span>
                        </div>
                      </div>
                      <a
                        href={`tel:${person.phone.replaceAll(' ', '')}`}
                        className="inline-flex min-h-11 items-center gap-1.5 pl-6 text-sm font-medium whitespace-nowrap text-gold-light tabular-nums transition-colors hover:text-white sm:min-h-0 sm:justify-self-end sm:pl-0"
                      >
                        {person.phone}
                        <ArrowUpRight className="size-3.5 shrink-0" aria-hidden="true" />
                      </a>
                    </div>
                  ))}

                  <div className="grid grid-cols-1 gap-1 py-2.5 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center sm:gap-4">
                    <div className="flex items-start gap-2.5">
                      <Mail className="mt-1 size-3.5 shrink-0 text-gold-light/85" aria-hidden="true" />
                      <div className="min-w-0">
                        <span className="block font-serif text-base leading-snug text-white">
                          Chambers Registry
                        </span>
                        <span className="block text-[13px] font-medium tracking-wide text-gold-light/90">
                          Briefs &amp; filings
                        </span>
                      </div>
                    </div>
                    <a
                      href={`mailto:${firmEmail}`}
                      className="inline-flex min-h-11 items-center gap-1.5 pl-6 text-sm font-medium whitespace-nowrap text-gold-light transition-colors hover:text-white sm:min-h-0 sm:justify-self-end sm:pl-0"
                    >
                      {firmEmail}
                      <ArrowUpRight className="size-3.5 shrink-0" aria-hidden="true" />
                    </a>
                  </div>
                </div>

                <div className="flex flex-col gap-2.5 border-t border-gold/15 pt-3.5">
                  <div className="flex items-center gap-2 text-gold-light">
                    <ShieldCheck className="size-4 shrink-0" aria-hidden="true" />
                    <h3 className="font-serif text-base font-normal text-white">
                      Pre-Briefing Protocol
                    </h3>
                  </div>
                  <div className="flex flex-col gap-2 text-sm leading-snug text-on-navy">
                    <div className="flex items-start gap-2">
                      <Calendar className="mt-0.5 size-3.5 shrink-0 text-gold-light/85" aria-hidden="true" />
                      <p>
                        Specify the forum or authority and the date of any notice or impugned order.
                      </p>
                    </div>
                    <div className="flex items-start gap-2">
                      <ShieldCheck className="mt-0.5 size-3.5 shrink-0 text-gold-light/85" aria-hidden="true" />
                      <p>
                        Withhold privileged papers until we complete a conflict-of-interest check.
                      </p>
                    </div>
                  </div>
                  <a
                    href="/time-limits/"
                    className="inline-flex min-h-11 items-center gap-1.5 pt-0.5 text-sm font-medium text-gold-light transition-colors hover:text-white sm:min-h-0"
                  >
                    <Clock className="size-3.5" aria-hidden="true" />
                    Check statutory limitation periods
                    <ArrowUpRight className="size-3.5" aria-hidden="true" />
                  </a>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Column: Equal-Height Written Brief / Enquiry Card */}
          <div className="flex h-full lg:col-span-7">
            <Card className="flex h-full w-full flex-col justify-between gap-4 rounded-sm border border-line/70 bg-paper py-5 shadow-none sm:py-6">
              <CardHeader className="gap-1.5 px-6 sm:px-7">
                <div className="flex items-center gap-2.5">
                  <div className="flex size-9 shrink-0 items-center justify-center rounded-sm bg-navy-900 text-gold-light">
                    <FileText className="size-4" aria-hidden="true" />
                  </div>
                  <h2 className="font-serif text-2xl font-normal text-ink sm:text-[1.7rem]">
                    Submit a Matter Brief
                  </h2>
                </div>
                <CardDescription className="text-sm leading-snug text-slate">
                  Transmitted directly to the Chambers registry. Writing does not create an
                  advocate–client engagement.
                </CardDescription>
              </CardHeader>

              <CardContent className="flex flex-1 flex-col px-6 sm:px-7">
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
                        Your brief has been received
                      </h3>
                    </div>
                    <p className="text-base leading-relaxed text-slate">
                      It is now with the Chambers registry. Where a limitation deadline is imminent,
                      please also telephone Counsel directly.
                    </p>
                    <div>
                      <Button
                        type="button"
                        variant="outline"
                        className="rounded-sm border-border bg-paper text-ink hover:bg-navy-900 hover:text-gold-light"
                        onClick={() => setSent(false)}
                      >
                        Submit another enquiry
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
                    className="flex flex-1 flex-col justify-between gap-3.5"
                  >
                    <FieldGroup className="gap-3">
                      <div className="grid grid-cols-1 items-start gap-x-4 gap-y-2.5 sm:grid-cols-2">
                        <Field className="gap-1.5" data-invalid={nameInvalid || undefined}>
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

                        <Field className="gap-1.5" data-invalid={emailInvalid || undefined}>
                          <FieldLabel htmlFor="email" className={labelClass}>
                            Email address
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

                        <Field className="gap-1.5">
                          <FieldLabel
                            htmlFor="phone"
                            className={`${labelClass} flex w-full items-baseline justify-between`}
                          >
                            <span>Telephone</span>
                            <span className="text-[13px] font-normal text-slate">Optional</span>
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

                        <Field className="gap-1.5">
                          <FieldLabel htmlFor="office" className={labelClass}>
                            Preferred seat
                          </FieldLabel>
                          <Select name="office" value={office} onValueChange={setOffice}>
                            <SelectTrigger id="office" className={selectTriggerClass}>
                              <SelectValue placeholder="Select an office" />
                            </SelectTrigger>
                            <SelectContent className="rounded-sm border-border bg-white text-ink">
                              <SelectGroup>
                                <SelectItem value="Cuttack">Cuttack (High Court Seat)</SelectItem>
                                <SelectItem value="Rourkela">Rourkela (Chambers)</SelectItem>
                                <SelectItem value="Online">Virtual Conference</SelectItem>
                              </SelectGroup>
                            </SelectContent>
                          </Select>
                        </Field>

                        <Field className="gap-1.5">
                          <FieldLabel htmlFor="subject" className={labelClass}>
                            Area of law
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
                                <SelectItem value="Something else">Other / Advisory</SelectItem>
                              </SelectGroup>
                            </SelectContent>
                          </Select>
                        </Field>

                        <Field className="gap-1.5">
                          <FieldLabel
                            htmlFor="date"
                            className={`${labelClass} flex w-full items-baseline justify-between`}
                          >
                            <span>Date of notice / order</span>
                            <span className="text-[13px] font-normal text-slate">Optional</span>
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

                      <Field className="gap-1.5" data-invalid={messageInvalid || undefined}>
                        <FieldLabel htmlFor="message" className={labelClass}>
                          Factual outline &amp; relief sought
                        </FieldLabel>
                        <Textarea
                          id="message"
                          name="message"
                          rows={3}
                          maxLength={1500}
                          placeholder="Outline the facts briefly, the court or authority concerned, and any approaching limitation date."
                          value={message}
                          onChange={(e) => setMessage(e.target.value)}
                          onBlur={() => setTouched((t) => ({ ...t, message: true }))}
                          aria-invalid={messageInvalid || undefined}
                          required
                          className="min-h-[96px] w-full rounded-sm border border-[#9aabbf] bg-white px-3 py-2.5 text-base leading-relaxed text-ink shadow-none placeholder:text-[#576a82] hover:border-[#6d8199] focus-visible:border-gold-ink focus-visible:ring-gold/35 md:text-[15px]"
                        />
                        {messageInvalid && (
                          <FieldError className="text-xs text-destructive">
                            Write a short outline of the matter.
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
                          <span data-why>{serverError}</span> Please telephone Counsel, or write to{' '}
                          <a className="link" href={`mailto:${firmEmail}`}>
                            {firmEmail}
                          </a>
                          .
                        </p>
                      </div>
                    )}

                    <div className="flex flex-col items-center gap-2 pt-1">
                      <Button
                        type="submit"
                        disabled={submitting}
                        className="min-h-12 w-full rounded-sm border border-gold bg-gold px-8 text-base font-medium text-navy-950 shadow-none transition-colors hover:bg-gold-light sm:w-72"
                      >
                        <Send data-icon="inline-start" aria-hidden="true" />
                        {submitting ? 'Sending...' : 'Send message'}
                      </Button>
                      <p className="w-full text-center text-[13px] leading-snug text-slate">
                        Details are used solely to respond and run a conflict-of-interest check. See the{' '}
                        <a className="link" href="/privacy/">
                          privacy policy
                        </a>
                        .
                      </p>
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
              Chambers &amp; Seats
            </h2>
            <p className="text-lg leading-relaxed text-on-navy lg:col-span-7">{virtualNote}</p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
            {offices.map((officeItem, index) => (
              <Card
                key={officeItem.city}
                className="justify-between gap-6 rounded-sm border border-gold/20 bg-navy-800/45 py-8 text-on-navy shadow-none"
              >
                <CardHeader className="gap-4 px-5 sm:px-9">
                  <div className="flex flex-wrap items-center justify-between gap-2.5">
                    <div className="flex size-11 shrink-0 items-center justify-center rounded-sm bg-navy-950 text-gold-light">
                      {index === 0 ? (
                        <Landmark className="size-5" aria-hidden="true" />
                      ) : (
                        <Building2 className="size-5" aria-hidden="true" />
                      )}
                    </div>
                    <Badge
                      variant="outline"
                      className="max-w-full whitespace-normal rounded-sm border-gold/35 bg-navy-950/70 px-3 py-1 text-left text-[13px] font-medium text-gold-light sm:whitespace-nowrap"
                    >
                      {index === 0
                        ? 'Principal Seat · High Court & Tribunals'
                        : 'Founding Chambers · Est. 1992'}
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
