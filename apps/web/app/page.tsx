"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, Check, CircleHelp, FileText, Sparkles, WandSparkles } from "lucide-react";

import { Button } from "~/components/ui/button";
import { Input } from "~/components/ui/input";

export default function Home() {
    const router = useRouter();

    const [showFormInput, setShowFormInput] = useState(false);
    const [formId, setFormId] = useState("");

    const openForm = () => {
        const id = formId.trim();

        if (!id) return;

        router.push(`/form/${id}`);
    };

    return (
        <main className="min-h-screen overflow-hidden text-white">
            <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
                <Link
                    href="/"
                    className="flex items-center gap-2.5 text-lg font-semibold tracking-tight"
                >
                    <span className="grid size-9 place-items-center rounded-xl bg-emerald-300 text-slate-950">
                        <FileText className="size-5" />
                    </span>
                    IuForms
                </Link>
                <div className="flex items-center gap-3">
                    <Link
                        href="/signin"
                        className="rounded-full px-4 py-2 text-sm text-white/65 transition hover:text-white"
                    >
                        Sign in
                    </Link>
                    <Button
                        asChild
                        size="sm"
                        className="rounded-full bg-white px-5 text-slate-950 hover:bg-emerald-100"
                    >
                        <Link href="/signup">Get started</Link>
                    </Button>
                </div>
            </nav>

            <section className="mx-auto grid min-h-[700px] max-w-6xl items-center gap-16 px-6 py-16 lg:grid-cols-[1fr_0.9fr] lg:py-24">
                <div className="relative z-10">
                    <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-emerald-200/15 bg-emerald-200/[0.06] px-3.5 py-2 text-xs font-medium text-emerald-100/85">
                        <Sparkles className="size-3.5" />A calmer way to collect answers
                    </div>
                    <h1 className="max-w-2xl text-5xl font-semibold leading-[1.05] tracking-[-0.055em] sm:text-6xl md:text-7xl">
                        Make space for
                        <span className="block text-emerald-200">good answers.</span>
                    </h1>
                    <p className="mt-7 max-w-lg text-base leading-7 text-white/55 sm:text-lg">
                        Build thoughtful forms, share them in a click, and keep every response in
                        one simple workspace.
                    </p>
                    <div className="mt-9 flex flex-wrap gap-3">
                        <Button
                            asChild
                            size="lg"
                            className="h-12 rounded-full bg-emerald-200 px-6 text-slate-950 hover:bg-emerald-100"
                        >
                            <Link href="/signup">
                                Create a form <ArrowRight className="ml-2 size-4" />
                            </Link>
                        </Button>
                        <Button
                            size="lg"
                            variant="outline"
                            onClick={() => setShowFormInput((value) => !value)}
                            className="h-12 rounded-full border-white/15 bg-white/[0.03] px-6 text-white hover:bg-white/10"
                        >
                            <CircleHelp className="mr-2 size-4" /> Fill a form
                        </Button>
                    </div>
                    {showFormInput && (
                        <div className="mt-5 max-w-lg rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                            <p className="mb-3 text-sm text-white/55">
                                Paste the form ID you were given.
                            </p>
                            <div className="flex gap-2">
                                <Input
                                    value={formId}
                                    onChange={(event) => setFormId(event.target.value)}
                                    onKeyDown={(event) => {
                                        if (event.key === "Enter") openForm();
                                    }}
                                    placeholder="Form ID"
                                    className="h-11 border-white/10 bg-black/30 text-white placeholder:text-white/30"
                                />
                                <Button
                                    onClick={openForm}
                                    disabled={!formId.trim()}
                                    className="h-11 rounded-xl bg-white px-5 text-slate-950 hover:bg-emerald-100"
                                >
                                    Open <ArrowRight className="ml-2 size-4" />
                                </Button>
                            </div>
                        </div>
                    )}
                    <div className="mt-9 flex flex-wrap gap-x-6 gap-y-2 text-xs text-white/45">
                        {["No clutter", "Easy to share", "Responses in one place"].map((item) => (
                            <span key={item} className="flex items-center gap-2">
                                <Check className="size-3.5 text-emerald-200" />
                                {item}
                            </span>
                        ))}
                    </div>
                </div>

                <div className="relative mx-auto w-full max-w-md">
                    <div className="absolute -inset-12 rounded-full bg-emerald-300/10 blur-3xl" />
                    <div className="relative rotate-1 rounded-[2rem] border border-white/10 bg-[#151a20] p-3 shadow-2xl shadow-black/50">
                        <div className="rounded-[1.5rem] border border-white/[0.07] bg-[#0f1318] p-6 sm:p-8">
                            <div className="mb-8 flex items-center justify-between">
                                <div className="flex items-center gap-2 text-sm font-medium">
                                    <WandSparkles className="size-4 text-emerald-200" /> Feedback
                                    form
                                </div>
                                <span className="rounded-full bg-emerald-200/10 px-2.5 py-1 text-[10px] font-medium text-emerald-100">
                                    LIVE
                                </span>
                            </div>
                            <div className="space-y-2">
                                <p className="text-xs uppercase tracking-[0.18em] text-white/35">
                                    A little about you
                                </p>
                                <h2 className="text-2xl font-semibold tracking-tight">
                                    What’s on your mind?
                                </h2>
                                <p className="text-sm leading-6 text-white/45">
                                    We’d love to hear what you think. It only takes a minute.
                                </p>
                            </div>
                            <div className="mt-8 space-y-5">
                                <div>
                                    <p className="mb-2 text-xs font-medium text-white/70">
                                        Your name
                                    </p>
                                    <div className="h-11 rounded-xl border border-white/10 bg-white/[0.025] px-3.5 py-3 text-xs text-white/25">
                                        e.g. Alex Morgan
                                    </div>
                                </div>
                                <div>
                                    <p className="mb-2 text-xs font-medium text-white/70">
                                        How was your experience?
                                    </p>
                                    <div className="h-24 rounded-xl border border-white/10 bg-white/[0.025] p-3.5 text-xs text-white/25">
                                        Share a few thoughts…
                                    </div>
                                </div>
                                <div className="flex items-center gap-2 text-xs text-white/45">
                                    <span className="grid size-4 place-items-center rounded border border-white/20">
                                        <Check className="size-3 text-emerald-200" />
                                    </span>{" "}
                                    You can contact me about my feedback
                                </div>
                                <div className="flex h-11 items-center justify-center rounded-xl bg-emerald-200 text-sm font-semibold text-slate-950">
                                    Send response <ArrowRight className="ml-2 size-4" />
                                </div>
                            </div>
                            <p className="mt-6 text-center text-[10px] text-white/25">
                                POWERED BY IUFORMS
                            </p>
                        </div>
                    </div>
                    <div className="absolute -bottom-5 -left-7 hidden items-center gap-3 rounded-2xl border border-white/10 bg-[#1a2027] px-4 py-3 shadow-xl sm:flex">
                        <span className="grid size-9 place-items-center rounded-xl bg-violet-300/10 text-violet-200">
                            <FileText className="size-4" />
                        </span>
                        <span>
                            <span className="block text-xs font-medium">New response</span>
                            <span className="text-[10px] text-white/40">
                                Just now · Feedback form
                            </span>
                        </span>
                    </div>
                </div>
            </section>

            <footer className="border-t border-white/[0.06] px-6 py-6 text-center text-xs text-white/35">
                © {new Date().getFullYear()} IuForms <span className="mx-2 text-white/15">·</span>{" "}
                Thoughtful forms, better conversations.
            </footer>
        </main>
    );
}
