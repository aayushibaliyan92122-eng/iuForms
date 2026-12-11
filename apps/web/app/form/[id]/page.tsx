"use client";

import { useEffect, useState, type FormEvent } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, CircleCheck, FileText, LockKeyhole } from "lucide-react";

import { useGetFormWithFields } from "~/hooks/api/form";
import { useCreateSubmission } from "~/hooks/api/form-submission";

import { Input } from "~/components/ui/input";
import { Button } from "~/components/ui/button";

export default function PublicFormPage() {
    const params = useParams();
    const formId = params?.id as string | undefined;

    const { form, isLoading } = useGetFormWithFields(formId ?? "");
    const { createSubmissionAsync, status, error } = useCreateSubmission();

    const [values, setValues] = useState<Record<string, string>>({});
    const [submitted, setSubmitted] = useState(false);

    useEffect(() => {
        if (!form?.fields) return;
        const initial: Record<string, string> = {};
        for (const field of form.fields) initial[field.id] = "";
        setValues(initial);
    }, [form?.fields]);

    const handleChange = (fieldId: string, value: string) => {
        setValues((current) => ({ ...current, [fieldId]: value }));
    };

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        if (!formId || form?.status !== "PUBLISHED") return;

        const payload = {
            formId,
            values: Object.entries(values).map(([fieldId, value]) => ({ fieldId, value })),
        };

        await createSubmissionAsync(payload);
        setSubmitted(true);
        setValues((current) => Object.fromEntries(Object.keys(current).map((key) => [key, ""])));
    };

    if (isLoading) {
        return (
            <main className="grid min-h-screen place-items-center px-6 text-sm text-white/50">
                Loading form…
            </main>
        );
    }

    if (!form) {
        return (
            <main className="grid min-h-screen place-items-center px-6 text-white">
                <div className="max-w-sm text-center">
                    <span className="mx-auto grid size-12 place-items-center rounded-2xl bg-white/[0.06] text-white/55">
                        <FileText className="size-5" />
                    </span>
                    <h1 className="mt-4 text-xl font-semibold">Form not found</h1>
                    <p className="mt-2 text-sm text-white/45">
                        This form may have been removed or the link may be incorrect.
                    </p>
                    <Button
                        asChild
                        variant="outline"
                        className="mt-5 rounded-xl border-white/10 bg-white/[0.03] text-white hover:bg-white/[0.08]"
                    >
                        <Link href="/">
                            <ArrowLeft className="mr-2 size-4" /> Go to IuForms
                        </Link>
                    </Button>
                </div>
            </main>
        );
    }

    if (form.status !== "PUBLISHED") {
        const isClosed = form.status === "CLOSED";
        return (
            <main className="grid min-h-screen place-items-center px-6 py-12 text-white">
                <div className="w-full max-w-lg rounded-[1.75rem] border border-white/[0.09] bg-[#151a20] p-8 text-center sm:p-10">
                    <span className="mx-auto grid size-14 place-items-center rounded-2xl bg-amber-200/10 text-amber-100">
                        <LockKeyhole className="size-6" />
                    </span>
                    <p className="mt-6 text-xs font-medium uppercase tracking-[0.16em] text-white/40">
                        {isClosed ? "Form closed" : "Not published"}
                    </p>
                    <h1 className="mt-2 text-2xl font-semibold tracking-tight">{form.title}</h1>
                    <p className="mt-3 text-sm leading-6 text-white/50">
                        {isClosed
                            ? "This form is no longer accepting responses."
                            : "This form isn’t accepting responses yet. Check back later."}
                    </p>
                </div>
            </main>
        );
    }

    return (
        <main className="min-h-screen px-4 py-10 text-white sm:px-6 sm:py-16">
            <div className="mx-auto max-w-2xl">
                <Link
                    href="/"
                    className="mb-6 inline-flex items-center gap-2 text-sm text-white/40 transition hover:text-white/75"
                >
                    <FileText className="size-4" /> IuForms
                </Link>
                <section className="overflow-hidden rounded-[1.75rem] border border-white/[0.09] bg-[#151a20]/95 shadow-2xl shadow-black/25">
                    <div className="h-1.5 bg-emerald-200" />
                    <div className="p-6 sm:p-10">
                        <div className="mb-7">
                            <span className="rounded-full bg-emerald-200/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-emerald-100">
                                Form
                            </span>
                            <h1 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
                                {form.title}
                            </h1>
                            {form.description ? (
                                <p className="mt-3 text-sm leading-6 text-white/50">
                                    {form.description}
                                </p>
                            ) : null}
                        </div>

                        {submitted ? (
                            <div
                                role="status"
                                className="mb-6 flex items-start gap-3 rounded-2xl border border-emerald-200/15 bg-emerald-200/[0.06] p-4 text-sm text-emerald-50"
                            >
                                <CircleCheck className="mt-0.5 size-5 shrink-0 text-emerald-200" />
                                <span>
                                    <strong className="font-medium">Thanks!</strong> Your response
                                    has been received.
                                </span>
                            </div>
                        ) : null}

                        <form onSubmit={handleSubmit} className="space-y-6">
                            {form.fields.map((field, index) => (
                                <div key={field.id} className="space-y-2.5">
                                    <label
                                        htmlFor={field.id}
                                        className="block text-sm font-medium text-white/85"
                                    >
                                        <span className="mr-2 text-xs text-white/30">
                                            {String(index + 1).padStart(2, "0")}
                                        </span>
                                        {field.label}
                                        {field.isRequired ? (
                                            <span className="ml-1 text-rose-300">*</span>
                                        ) : null}
                                    </label>
                                    {field.type === "TEXT" && (
                                        <Input
                                            id={field.id}
                                            required={field.isRequired}
                                            value={values[field.id] ?? ""}
                                            onChange={(event) =>
                                                handleChange(field.id, event.target.value)
                                            }
                                            placeholder={field.placeholder ?? ""}
                                            className="h-11 border-white/10 bg-black/20 text-white placeholder:text-white/25"
                                        />
                                    )}
                                    {field.type === "NUMBER" && (
                                        <Input
                                            id={field.id}
                                            type="number"
                                            required={field.isRequired}
                                            value={values[field.id] ?? ""}
                                            onChange={(event) =>
                                                handleChange(field.id, event.target.value)
                                            }
                                            placeholder={field.placeholder ?? ""}
                                            className="h-11 border-white/10 bg-black/20 text-white placeholder:text-white/25"
                                        />
                                    )}
                                    {field.type === "EMAIL" && (
                                        <Input
                                            id={field.id}
                                            type="email"
                                            required={field.isRequired}
                                            value={values[field.id] ?? ""}
                                            onChange={(event) =>
                                                handleChange(field.id, event.target.value)
                                            }
                                            placeholder={field.placeholder ?? ""}
                                            className="h-11 border-white/10 bg-black/20 text-white placeholder:text-white/25"
                                        />
                                    )}
                                    {field.type === "PASSWORD" && (
                                        <Input
                                            id={field.id}
                                            type="password"
                                            required={field.isRequired}
                                            value={values[field.id] ?? ""}
                                            onChange={(event) =>
                                                handleChange(field.id, event.target.value)
                                            }
                                            placeholder={field.placeholder ?? ""}
                                            className="h-11 border-white/10 bg-black/20 text-white placeholder:text-white/25"
                                        />
                                    )}
                                    {field.type === "YES_NO" && (
                                        <select
                                            id={field.id}
                                            required={field.isRequired}
                                            value={values[field.id] ?? ""}
                                            onChange={(event) =>
                                                handleChange(field.id, event.target.value)
                                            }
                                            className="h-11 w-full rounded-xl border border-white/10 bg-[#11161b] px-3 text-sm text-white"
                                        >
                                            <option value="">Select an option</option>
                                            <option value="YES">Yes</option>
                                            <option value="NO">No</option>
                                        </select>
                                    )}
                                    {field.description ? (
                                        <p className="text-xs leading-5 text-white/40">
                                            {field.description}
                                        </p>
                                    ) : null}
                                </div>
                            ))}

                            {error ? (
                                <p role="alert" className="text-sm text-red-300">
                                    {error.message}
                                </p>
                            ) : null}

                            <div className="border-t border-white/[0.08] pt-5">
                                <Button
                                    type="submit"
                                    disabled={status === "pending"}
                                    className="h-11 w-full rounded-xl bg-emerald-200 font-medium text-slate-950 hover:bg-emerald-100 sm:w-auto sm:px-7"
                                >
                                    {status === "pending" ? "Sending response…" : "Submit response"}
                                </Button>
                                <p className="mt-3 text-xs text-white/30">
                                    Your answers are securely sent to the form owner.
                                </p>
                            </div>
                        </form>
                    </div>
                </section>
                <p className="mt-5 text-center text-xs text-white/25">Made with IuForms</p>
            </div>
        </main>
    );
}
