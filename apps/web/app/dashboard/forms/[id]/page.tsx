// apps/web/app/dashboard/forms/[id]/page.tsx

"use client";

import { useEffect,useState, type FormEvent } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Eye, Plus } from "lucide-react";

import { useCreateField, useGetFields ,useUpdateField, useDeleteField } from "~/hooks/api/form-field";

import { Button } from "~/components/ui/button";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "~/components/ui/dialog";
import { Input } from "~/components/ui/input";
import { Textarea } from "~/components/ui/textarea";
import { Checkbox } from "~/components/ui/checkbox";

export default function FormBuilder() {
    const params = useParams();
    const formId = params?.id as string | undefined;

    const [open, setOpen] = useState(false);
    const [label, setLabel] = useState("");
    const [type, setType] = useState<"TEXT" | "NUMBER" | "EMAIL" | "YES_NO" | "PASSWORD">("TEXT");
    const [description, setDescription] = useState("");
    const [placeholder, setPlaceholder] = useState("");
    const [isRequired, setIsRequired] = useState(false);

   

    //edit states
    const [editFieldId, setEditFieldId] = useState<string | null>(null);
    //dlt
    const [deleteFieldId, setDeleteFieldId] = useState<string | null>(null);

const [editLabel, setEditLabel] = useState("");
const [editType, setEditType] = useState<
    "TEXT" | "NUMBER" | "EMAIL" | "YES_NO" | "PASSWORD"
>("TEXT");
const [editDescription, setEditDescription] = useState("");
const [editPlaceholder, setEditPlaceholder] = useState("");
const [editIsRequired, setEditIsRequired] = useState(false);
//

 const { createFieldAsync, status, error } = useCreateField(formId ?? "");
    const { fields, isLoading: fieldsLoading } = useGetFields(formId ?? "");
//dlt hook call


const {
  deleteFieldAsync,
  status: deleteStatus,
  error: deleteError,
} = useDeleteField(formId ?? "");

//update hook call area

const {
    updateFieldAsync,
    status: updateStatus,
    error: updateError,
} = useUpdateField(formId ?? "");

//edit
const editingField = fields?.find((field) => field.id === editFieldId);

//dlt
const deletingField = fields?.find(
  (field) => field.id === deleteFieldId
);

//
    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (!formId) return;

        await createFieldAsync({
            label: label.trim(),
            type,
            formId,
            description: description.trim() ? description.trim() : undefined,
            placeholder: placeholder.trim() ? placeholder.trim() : undefined,
            isRequired,
        });

        setOpen(false);
        setLabel("");
        setType("TEXT");
        setDescription("");
        setPlaceholder("");
        setIsRequired(false);
    };

    //useeffect for updation

    useEffect(() => {
    if (!editingField) return;

    setEditLabel(editingField.label);
    setEditType(editingField.type);
    setEditDescription(editingField.description ?? "");
    setEditPlaceholder(editingField.placeholder ?? "");
    setEditIsRequired(editingField.isRequired);
}, [editingField]);

//updatehandler

const handleUpdate = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!editFieldId) return;

    await updateFieldAsync({
        fieldId: editFieldId,
        label: editLabel.trim(),
        type: editType,
        description: editDescription.trim()
            ? editDescription.trim()
            : undefined,
        placeholder: editPlaceholder.trim()
            ? editPlaceholder.trim()
            : undefined,
        isRequired: editIsRequired,
    });

    setEditFieldId(null);
};

//dlthandler
const handleDelete = async () => {
  if (!deleteFieldId) return;

  await deleteFieldAsync({
    fieldId: deleteFieldId,
  });

  setDeleteFieldId(null);
};
    
     return(<main className="text-white">
        
            <div className="mx-auto max-w-4xl">
                <Link href="/dashboard/forms" className="mb-5 inline-flex items-center gap-2 text-sm text-white/45 transition hover:text-white">
                    <ArrowLeft className="size-4" /> All forms
                </Link>
                <div className="mb-7 flex flex-col gap-5 rounded-[1.75rem] border border-white/[0.09] bg-gradient-to-br from-[#1a2327] to-[#14161d] p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
                    <div>
                        <p className="text-xs font-medium uppercase tracking-[0.16em] text-emerald-100/65">Form studio</p>
                        <h1 className="mt-2 text-3xl font-semibold tracking-tight">Build your form</h1>
                        <p className="mt-2 text-sm text-white/50">{fields?.length ?? 0} {fields?.length === 1 ? "question" : "questions"} · Add and arrange your form fields.</p>
                    </div>
                    <div className="flex flex-wrap gap-2">
                        <Button asChild variant="outline" className="rounded-xl border-white/10 bg-white/[0.03] text-white hover:bg-white/[0.08]">
                            <Link href={`/form/${formId}`}><Eye className="mr-2 size-4" /> Preview</Link>
                        </Button>

                    <Dialog open={open} onOpenChange={setOpen}>
                        <DialogTrigger asChild>
                            <Button className="rounded-xl bg-emerald-200 text-slate-950 hover:bg-emerald-100"><Plus className="mr-2 size-4" /> Add field</Button>
                        </DialogTrigger>

                        <DialogContent className="border-white/10 bg-zinc-950 text-white sm:max-w-md">
                            <DialogHeader>
                                <DialogTitle>Create Field</DialogTitle>
                                <DialogDescription className="text-white/60">
                                    Add a field to this form.
                                </DialogDescription>
                            </DialogHeader>

                            <form className="space-y-4" onSubmit={handleSubmit}>
                                <div>
                                    <label className="text-sm text-white/70 block mb-1">
                                        Label
                                    </label>
                                    <Input
                                        value={label}
                                        onChange={(e) => setLabel(e.target.value)}
                                        placeholder="Field label"
                                    />
                                </div>

                                <div>
                                    <label className="text-sm text-white/70 block mb-1">Type</label>
                                    <select
                                        value={type}
                                        onChange={(e) =>
                                            setType(
                                                e.target.value as
                                                    | "TEXT"
                                                    | "NUMBER"
                                                    | "EMAIL"
                                                    | "YES_NO"
                                                    | "PASSWORD",
                                            )
                                        }
                                        className="w-full rounded-xl border border-white/10 bg-[#11161b] px-3 py-2.5 text-sm text-white"
                                    >
                                        <option value="TEXT">Text</option>
                                        <option value="NUMBER">Number</option>
                                        <option value="EMAIL">Email</option>
                                        <option value="YES_NO">Yes / No</option>
                                        <option value="PASSWORD">Password</option>
                                    </select>
                                </div>

                                <div>
                                    <label className="text-sm text-white/70 block mb-1">
                                        Description
                                    </label>
                                    <Textarea
                                        value={description}
                                        onChange={(e) => setDescription(e.target.value)}
                                        placeholder="Optional helper text"
                                    />
                                </div>

                                <div>
                                    <label className="text-sm text-white/70 block mb-1">
                                        Placeholder
                                    </label>
                                    <Input
                                        value={placeholder}
                                        onChange={(e) => setPlaceholder(e.target.value)}
                                        placeholder="Optional placeholder"
                                    />
                                </div>

                                <div className="flex items-center gap-2">
                                    <Checkbox
                                        checked={isRequired}
                                        onCheckedChange={(v) => setIsRequired(Boolean(v))}
                                    />
                                    <span className="text-sm text-white/70">Required</span>
                                </div>

                                {error ? (
                                    <p className="text-sm text-red-400">{error.message}</p>
                                ) : null}

                                <DialogFooter>
                                    <Button
                                        type="submit"
                                        disabled={status === "pending" || !label.trim()}
                                        className="bg-white text-black"
                                    >
                                        {status === "pending" ? "Creating..." : "Create Field"}
                                    </Button>
                                </DialogFooter>
                            </form>
                        </DialogContent>
                    </Dialog>
                    </div>
                </div>

                <section className="rounded-[1.75rem] border border-white/[0.08] bg-[#14191f]/80 p-5 sm:p-7">
                    <div className="mb-5 flex items-center justify-between">
                        <div>
                            <h2 className="text-lg font-semibold">Questions</h2>
                            <p className="mt-1 text-sm text-white/45">Add the fields you want people to answer.</p>
                        </div>
                        <span className="rounded-lg border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 text-xs text-white/45">{fields?.length ?? 0} total</span>
                    </div>

                    {fieldsLoading ? (
                        <div className="rounded-xl border border-white/[0.08] bg-black/15 p-5 text-sm text-white/50">
                            Loading fields...
                        </div>
                    ) : fields && fields.length > 0 ? (
                        fields.map((f, index) => (
                            <div
                                key={f.id}
                                className="mb-3 flex flex-col gap-4 rounded-2xl border border-white/[0.08] bg-black/15 p-4 transition hover:border-white/[0.14] sm:flex-row sm:items-center sm:justify-between sm:p-5"
                            >
                                <div className="flex min-w-0 items-start gap-3">
                                    <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-white/[0.06] text-xs font-medium text-white/50">{String(index + 1).padStart(2, "0")}</span>
                                    <div className="min-w-0">
                                        <div className="font-medium text-white">{f.label}{f.isRequired ? <span className="ml-1 text-rose-300">*</span> : null}</div>
                                        <div className="mt-1 text-sm text-white/45">{f.description || f.placeholder || "No helper text"}</div>
                                    </div>
                                </div>

    <div className="flex shrink-0 items-center gap-2 sm:gap-3">
  <div className="rounded-lg bg-white/[0.05] px-2.5 py-1.5 text-xs text-white/50">
    {f.type.replace("_", " ")}
  </div>

  <Button
    type="button"
    variant="outline"
    onClick={() => setEditFieldId(f.id)}
  >
    Edit
  </Button>

  <Button
    type="button"
    variant="destructive"
    onClick={() => setDeleteFieldId(f.id)}
  >
    Delete
  </Button>
</div>
                            </div>
                        ))
                    ) : (
                        <div className="rounded-2xl border border-dashed border-white/15 bg-black/10 px-6 py-12 text-center">
                            <span className="mx-auto grid size-11 place-items-center rounded-xl bg-emerald-200/10 text-emerald-100"><Plus className="size-5" /></span>
                            <h3 className="mt-4 font-medium text-white">Start with your first question</h3>
                            <p className="mt-1 text-sm text-white/45">Add a field to shape what your audience can share.</p>
                        </div>
                    )}
                </section>
            </div>



            <Dialog
    open={editFieldId !== null}
    onOpenChange={(isOpen) => {
        if (!isOpen) {
            setEditFieldId(null);
        }
    }}
>
    <DialogContent className="border-white/10 bg-zinc-950 text-white sm:max-w-md">
        <DialogHeader>
            <DialogTitle>Edit Field</DialogTitle>

            <DialogDescription className="text-white/60">
                Update this field&apos;s settings.
            </DialogDescription>
        </DialogHeader>

        <form className="space-y-4" onSubmit={handleUpdate}>
            <div>
                <label className="mb-1 block text-sm text-white/70">
                    Label
                </label>

                <Input
                    value={editLabel}
                    onChange={(e) => setEditLabel(e.target.value)}
                    placeholder="Field label"
                />
            </div>

            <div>
                <label className="mb-1 block text-sm text-white/70">
                    Type
                </label>

                <select
                    value={editType}
                    onChange={(e) =>
                        setEditType(
                            e.target.value as
                                | "TEXT"
                                | "NUMBER"
                                | "EMAIL"
                                | "YES_NO"
                                | "PASSWORD",
                        )
                    }
                    className="w-full rounded-xl border border-white/10 bg-[#11161b] px-3 py-2.5 text-sm text-white"
                >
                    <option value="TEXT">Text</option>
                    <option value="NUMBER">Number</option>
                    <option value="EMAIL">Email</option>
                    <option value="YES_NO">Yes / No</option>
                    <option value="PASSWORD">Password</option>
                </select>
            </div>

            <div>
                <label className="mb-1 block text-sm text-white/70">
                    Description
                </label>

                <Textarea
                    value={editDescription}
                    onChange={(e) => setEditDescription(e.target.value)}
                    placeholder="Optional helper text"
                />
            </div>

            <div>
                <label className="mb-1 block text-sm text-white/70">
                    Placeholder
                </label>

                <Input
                    value={editPlaceholder}
                    onChange={(e) => setEditPlaceholder(e.target.value)}
                    placeholder="Optional placeholder"
                />
            </div>

            <div className="flex items-center gap-2">
                <Checkbox
                    checked={editIsRequired}
                    onCheckedChange={(value) =>
                        setEditIsRequired(Boolean(value))
                    }
                />

                <span className="text-sm text-white/70">Required</span>
            </div>

            {updateError ? (
                <p className="text-sm text-red-400">
                    {updateError.message}
                </p>
            ) : null}

            <DialogFooter>
                <Button
                    type="button"
                    variant="outline"
                    onClick={() => setEditFieldId(null)}
                >
                    Cancel
                </Button>

                <Button
                    type="submit"
                    disabled={
                        updateStatus === "pending" ||
                        !editLabel.trim()
                    }
                    className="bg-white text-black"
                >
                    {updateStatus === "pending"
                        ? "Updating..."
                        : "Update Field"}
                </Button>
            </DialogFooter>
        </form>
    </DialogContent>
</Dialog>




<Dialog
  open={deleteFieldId !== null}
  onOpenChange={(isOpen) => {
    if (!isOpen && deleteStatus !== "pending") {
      setDeleteFieldId(null);
    }
  }}
>
  <DialogContent className="border-white/10 bg-zinc-950 text-white sm:max-w-md">
    <DialogHeader>
      <DialogTitle>Delete field?</DialogTitle>

      <DialogDescription className="text-white/60">
        Are you sure you want to delete
        {deletingField ? ` "${deletingField.label}"` : " this field"}?
        This action cannot be undone.
      </DialogDescription>
    </DialogHeader>

    {deleteError ? (
      <p className="text-sm text-red-400">
        {deleteError.message}
      </p>
    ) : null}

    <DialogFooter>
      <Button
        type="button"
        variant="outline"
        disabled={deleteStatus === "pending"}
        onClick={() => setDeleteFieldId(null)}
      >
        Cancel
      </Button>

      <Button
        type="button"
        variant="destructive"
        disabled={deleteStatus === "pending"}
        onClick={handleDelete}
      >
        {deleteStatus === "pending"
          ? "Deleting..."
          : "Delete Field"}
      </Button>
    </DialogFooter>
  </DialogContent>
</Dialog>
        </main>
    
)}
