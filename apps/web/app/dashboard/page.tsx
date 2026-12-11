"use client";

import Link from "next/link";
import { ArrowRight, FileText, LayoutGrid, MessageSquareText, Sparkles } from "lucide-react";

import { Button } from "~/components/ui/button";
import { useDashboardStats, useRecentForms } from "~/hooks/api/dashboard";
import { useUser } from "~/hooks/api/auth";

function getGreeting() {
    const hour = new Date().getHours();
    if (hour < 12) return "Good morning";
    if (hour < 18) return "Good afternoon";
    return "Good evening";
}

function formatDate(dateString?: string | null) {
    if (!dateString) return "Unknown";
    return new Date(dateString).toLocaleDateString(undefined, {
        month: "short",
        day: "numeric",
        year: "numeric",
    });
}

export default function DashboardOverview() {
    const { user } = useUser();
    const { stats, isLoading: statsLoading, error: statsError } = useDashboardStats();
    const { forms, isLoading: formsLoading, error: formsError } = useRecentForms();

    return (
        <main className="text-white">
            <div className="mx-auto flex w-full max-w-6xl flex-col gap-7">
                <section className="relative overflow-hidden rounded-[1.75rem] border border-white/[0.09] bg-gradient-to-br from-[#1a2327] via-[#151b20] to-[#14161d] p-7 sm:p-9">
                    <div className="absolute -right-14 -top-24 size-72 rounded-full bg-emerald-300/[0.07] blur-3xl" />
                    <div className="relative flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
                        <div className="space-y-2">
                            <p className="flex items-center gap-2 text-sm text-emerald-100/70">
                                <Sparkles className="size-4" />
                                {getGreeting()}, {user?.fullName ?? "there"}
                            </p>
                            <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                                Your workspace
                            </h1>
                            <p className="max-w-xl text-sm leading-6 text-white/50">
                                A quick look at your forms and the people responding to them.
                            </p>
                        </div>
                        <Button
                            asChild
                            className="relative rounded-xl bg-emerald-200 text-slate-950 hover:bg-emerald-100"
                        >
                            <Link href="/dashboard/forms">
                                <FileText className="mr-2 size-4" /> Create a form
                                <ArrowRight className="ml-2 size-4" />
                            </Link>
                        </Button>
                    </div>

                    <div className="relative mt-8 grid gap-3 sm:grid-cols-3">
                        <div className="rounded-2xl border border-white/[0.08] bg-black/20 p-5">
                            <div className="flex items-center justify-between text-sm text-white/55">
                                <span>Total forms</span>
                                <FileText className="size-4 text-emerald-100/60" />
                            </div>
                            <p className="mt-4 text-3xl font-semibold tracking-tight">
                                {statsLoading ? "—" : (stats?.totalForms ?? 0)}
                            </p>
                        </div>
                        <div className="rounded-2xl border border-white/[0.08] bg-black/20 p-5">
                            <div className="flex items-center justify-between text-sm text-white/55">
                                <span>Total responses</span>
                                <MessageSquareText className="size-4 text-violet-200/70" />
                            </div>
                            <p className="mt-4 text-3xl font-semibold tracking-tight">
                                {statsLoading ? "—" : (stats?.totalResponses ?? 0)}
                            </p>
                        </div>
                        <div className="rounded-2xl border border-white/[0.08] bg-black/20 p-5">
                            <div className="flex items-center justify-between text-sm text-white/55">
                                <span>Total fields</span>
                                <LayoutGrid className="size-4 text-amber-100/70" />
                            </div>
                            <p className="mt-4 text-3xl font-semibold tracking-tight">
                                {statsLoading ? "—" : (stats?.totalFields ?? 0)}
                            </p>
                        </div>
                    </div>
                    {statsError ? (
                        <p className="relative mt-3 text-xs text-red-300">
                            Could not load workspace stats.
                        </p>
                    ) : null}
                </section>

                <section className="rounded-[1.75rem] border border-white/[0.08] bg-[#14191f]/80 p-6 sm:p-8">
                    <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                        <div>
                            <p className="text-xs font-medium uppercase tracking-[0.16em] text-white/40">
                                Your work
                            </p>
                            <h2 className="mt-1 text-2xl font-semibold tracking-tight">
                                Recent forms
                            </h2>
                        </div>
                        <Button
                            asChild
                            variant="outline"
                            className="rounded-xl border-white/10 bg-white/[0.03] text-white hover:bg-white/[0.08]"
                        >
                            <Link href="/dashboard/forms">
                                View all forms <ArrowRight className="ml-2 size-4" />
                            </Link>
                        </Button>
                    </div>

                    {formsLoading ? (
                        <div className="rounded-2xl border border-white/[0.08] bg-black/15 p-8 text-center text-sm text-white/50">
                            Loading your forms…
                        </div>
                    ) : formsError ? (
                        <div className="rounded-2xl border border-red-300/10 bg-red-300/[0.04] p-6 text-sm text-red-300">
                            Unable to load recent forms.
                        </div>
                    ) : forms && forms.length > 0 ? (
                        <div className="grid gap-3">
                            {forms.slice(0, 5).map((form) => (
                                <article
                                    key={form.id}
                                    className="rounded-2xl border border-white/[0.08] bg-black/15 p-5 transition hover:border-white/[0.14] hover:bg-white/[0.025]"
                                >
                                    <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                                        <div className="space-y-2">
                                            <div className="flex flex-wrap items-center gap-2 text-xs text-white/40">
                                                <span className="rounded-full bg-emerald-200/10 px-2.5 py-1 font-medium text-emerald-100">
                                                    FORM
                                                </span>
                                                <span>
                                                    {formatDate(form.updatedAt ?? form.createdAt)}
                                                </span>
                                            </div>
                                            <h3 className="text-lg font-semibold text-white">
                                                {form.title}
                                            </h3>
                                            <p className="max-w-2xl text-sm text-white/50">
                                                {form.description || "No description added"}
                                            </p>
                                            <div className="mt-3 flex flex-wrap gap-2 text-xs text-white/45">
                                                <span className="rounded-lg border border-white/[0.08] bg-white/[0.03] px-2.5 py-1.5">
                                                    {form.fieldCount} fields
                                                </span>
                                                <span className="rounded-lg border border-white/[0.08] bg-white/[0.03] px-2.5 py-1.5">
                                                    {form.responseCount} responses
                                                </span>
                                            </div>
                                        </div>
                                        <div className="flex flex-wrap gap-2 sm:justify-end">
                                            <Button
                                                asChild
                                                variant="outline"
                                                size="sm"
                                                className="border-white/10 bg-white/[0.03] text-white hover:bg-white/[0.08]"
                                            >
                                                <Link href={`/dashboard/forms/${form.id}`}>
                                                    Edit form
                                                </Link>
                                            </Button>
                                            <Button
                                                asChild
                                                variant="outline"
                                                size="sm"
                                                className="border-white/10 bg-white/[0.03] text-white hover:bg-white/[0.08]"
                                            >
                                                <Link
                                                    href={`/dashboard/forms/${form.id}/submissions`}
                                                >
                                                    Responses
                                                </Link>
                                            </Button>
                                            <Button
                                                asChild
                                                variant="ghost"
                                                size="sm"
                                                className="text-white/55 hover:bg-white/[0.06] hover:text-white"
                                            >
                                                <Link href={`/form/${form.id}`}>Preview</Link>
                                            </Button>
                                        </div>
                                    </div>
                                </article>
                            ))}
                        </div>
                    ) : (
                        <div className="rounded-2xl border border-dashed border-white/15 bg-black/10 px-6 py-12 text-center">
                            <span className="mx-auto grid size-12 place-items-center rounded-2xl bg-emerald-200/10 text-emerald-100">
                                <FileText className="size-5" />
                            </span>
                            <h3 className="mt-4 font-medium">Your forms will show up here</h3>
                            <p className="mx-auto mt-1 max-w-sm text-sm text-white/45">
                                Create your first form to start collecting responses.
                            </p>
                            <Button
                                asChild
                                className="mt-5 rounded-xl bg-emerald-200 text-slate-950 hover:bg-emerald-100"
                            >
                                <Link href="/dashboard/forms">Create your first form</Link>
                            </Button>
                        </div>
                    )}
                </section>
            </div>
        </main>
    );
}
