// apps/web/app/form/[id]/submissions/page.tsx

"use client";
import { useMemo } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Download, Trash2 } from "lucide-react";
import { useGetSubmissionsByFormId , useDeleteSubmission } from "~/hooks/api/form-submission";
import { useGetFields } from "~/hooks/api/form-field";

///csv export


const escapeCsvValue = (value: string) => {
  const hasSpecialCharacter =
    value.includes(",") ||
    value.includes('"') ||
    value.includes("\n");

  if (!hasSpecialCharacter) {
    return value;
  }

  const escapedValue =
    value.replaceAll('"', '""');

  return `"${escapedValue}"`;
};
  

type Submission = {
    id: string;
    formId?: string | null;
    values?: { fieldId: string; value: string }[] | null;
    createdAt?: string | null;
    updatedAt?: string | null;
};

export default function FormSubmissions() {
    const params = useParams();
    const formId = params?.id as string | undefined;

    //deleteone

const {
  deleteSubmissionAsync,
  isPending: isDeletingSubmission,
  error: deleteSubmissionError,
} = useDeleteSubmission(formId ?? "");




    const { submissions, isLoading: subsLoading, error } = useGetSubmissionsByFormId(formId ?? "");
    const { fields, isLoading: fieldsLoading } = useGetFields(formId ?? "");

    
   

    const rows = useMemo(() => (submissions ?? []) as Submission[], [submissions]);


    





    const loading = subsLoading || fieldsLoading;

    if (loading) return <div className="rounded-2xl border border-white/[0.08] bg-[#14191f]/80 p-8 text-sm text-white/50">Loading responses…</div>;
if (error) {
  return (
    <div className="rounded-2xl border border-red-300/10 bg-red-300/[0.04] p-6 text-sm text-red-300">
      Form not found or you are not authorized to view responses.
    </div>
  );
}


//ye csv part


const orderedFields = (fields ?? [])
  .slice()
  .sort(
    (a, b) =>
      parseFloat(a.index) - parseFloat(b.index)
  );


const headerCells = ["submitted at" , ...orderedFields.map((field) => field.label)]

const headerRow = headerCells.map((cell)=> escapeCsvValue(cell)).join(",")


//now values
const dataRows = rows.map((submission) => {
  const fieldValues = orderedFields.map((field) => {
    const submittedValue = submission.values?.find(
      (value) => value.fieldId === field.id
    );

    return submittedValue
      ? submittedValue.value
      : "";
  });

  // abhi yahan fieldValues mil gaya
  const rowCells = [submission.createdAt
     ? new Date(submission.createdAt).toLocaleString()
     :"" ,
     ...fieldValues
  ]

 return rowCells.map((cells)=> escapeCsvValue(cells)).join(",")
});



  // 👇 YAHAN download function
  const handleExportCsv = () => {

const csvPattern = `${headerRow}\n${dataRows.join("\n")}`

    const blob = new Blob(
      [csvPattern],
      { type: "text/csv" }
    );

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = "submissions.csv";

    link.click();

    URL.revokeObjectURL(url);
  };



  

    return (
        <main className="text-white">
            <div className="mx-auto flex max-w-6xl flex-col gap-5">
                <Link href={`/dashboard/forms/${formId}`} className="inline-flex items-center gap-2 text-sm text-white/45 transition hover:text-white">
                    <ArrowLeft className="size-4" /> Back to form builder
                </Link>
                <header className="flex flex-col gap-5 rounded-[1.75rem] border border-white/[0.09] bg-gradient-to-br from-[#1a2327] to-[#14161d] p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
                    <div>
                        <p className="text-xs font-medium uppercase tracking-[0.16em] text-emerald-100/65">Responses</p>
                        <h1 className="mt-2 text-3xl font-semibold tracking-tight">Form submissions</h1>
                        <p className="mt-2 text-sm text-white/50">Review and export the responses you’ve received.</p>
                    </div>
                    <button
                        type="button"
                        onClick={handleExportCsv}
                        disabled={rows.length === 0}
                        className="inline-flex h-11 items-center justify-center rounded-xl bg-emerald-200 px-4 text-sm font-medium text-slate-950 transition hover:bg-emerald-100 disabled:cursor-not-allowed disabled:opacity-40"
                    >
                        <Download className="mr-2 size-4" /> Export CSV
                    </button>
                </header>

                {/* determine ordered fields to render as columns */}
                {rows.length === 0 ? (
                    <div className="rounded-2xl border border-dashed border-white/15 bg-[#14191f]/60 px-6 py-14 text-center">
                        <span className="mx-auto grid size-12 place-items-center rounded-2xl bg-violet-300/10 text-violet-100"><Download className="size-5" /></span>
                        <h2 className="mt-4 font-medium">No responses yet</h2>
                        <p className="mt-1 text-sm text-white/45">When people submit this form, their answers will appear here.</p>
                    </div>
                ) : (
                    <div className="overflow-hidden rounded-2xl border border-white/[0.08] bg-[#14191f]/75">
                        <div className="flex items-center justify-between border-b border-white/[0.08] px-5 py-4">
                            <div>
                                <h2 className="font-medium">All responses</h2>
                                <p className="mt-1 text-xs text-white/40">{rows.length} {rows.length === 1 ? "response" : "responses"} received</p>
                            </div>
                        </div>
                        {deleteSubmissionError ? <p className="px-5 pt-4 text-sm text-red-300">{deleteSubmissionError.message}</p> : null}
                        <div className="overflow-auto">
                        <table className="min-w-full text-left text-sm">
                            <thead className="bg-white/[0.035] text-xs uppercase tracking-wide text-white/45">
                                <tr>
                                    <th className="px-4 py-3 font-medium">ID</th>
                                    <th className="px-4 py-3 font-medium">Submitted</th>

                                    {/** render a column per field in index order */}
                                    {(fields ?? [])
                                        .slice()
                                        .sort((a, b) => parseFloat(a.index) - parseFloat(b.index))
                                        .map((f) => (
                                            <th key={f.id} className="px-4 py-3 font-medium">
                                                {f.label}
                                            </th>
                                        ))}
  <th className="px-4 py-3 font-medium">
  Actions
</th>
                                </tr>
                            </thead>
                            <tbody>
                                {rows.map((r) => (
                                    <tr key={r.id} className="border-t border-white/[0.06] text-white/75 transition hover:bg-white/[0.025]">
                                        <td className="max-w-40 px-4 py-4 align-top text-xs text-white/35">
                                            <span className="block truncate" title={r.id}>{r.id}</span>
                                        </td>
                                        <td className="whitespace-nowrap px-4 py-4 align-top text-xs text-white/50">
                                            {r.createdAt
                                                ? new Date(r.createdAt).toLocaleString()
                                                : "-"}
                                        </td>

                                        {(fields ?? [])
                                            .slice()
                                            .sort(
                                                (a, b) => parseFloat(a.index) - parseFloat(b.index),
                                            )
                                            .map((f) => {
                                                const v = r.values?.find((x) => x.fieldId === f.id);
                                                return (
                                                    <td
                                                        key={f.id}
                                                        className="max-w-64 px-4 py-4 align-top text-xs text-white/70"
                                                    >
                                                        {v ? v.value : "-"}
                                                    </td>
                                                );
                                            })}
<td className="px-4 py-3">
 <button
  type="button"
  title="Delete submission"
  disabled={isDeletingSubmission}
  onClick={async () => {
    await deleteSubmissionAsync({
      submissionId: r.id,
    });
  }}
  className="inline-flex size-9 items-center justify-center rounded-lg border border-white/[0.08] text-white/40 transition hover:border-rose-300/20 hover:bg-rose-300/[0.06] hover:text-rose-200 disabled:opacity-40"
>
  <Trash2 className="size-4" />
  <span className="sr-only">{isDeletingSubmission ? "Deleting..." : "Delete submission"}</span>
</button>
</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    </div>
                )}
            </div>
        </main>
    );
}



