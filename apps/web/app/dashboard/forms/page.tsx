// apps/web/app/dashboard/forms/page.tsx

"use client";

import { useEffect , useState, type FormEvent } from "react";
import Link from "next/link";
import {Check,
  Copy,
  ExternalLink, Eye, PencilLine, Plus, Share2 } from "lucide-react";

import { useCreateForm, useListForms ,useUpdateForm , useDeleteForm , useUpdateFormStatus } from "~/hooks/api/form";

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

export default function DashboardForms() {
    const [open, setOpen] = useState(false);
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");

    const { createFormAsync, error, status } = useCreateForm();
    const { forms, isLoading, error: formsError } = useListForms();

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        await createFormAsync({
            title: title.trim(),
            description: description.trim() ? description.trim() : undefined,
        });

        setOpen(false);
        setTitle("");
        setDescription("");
    };

    //updateform
    const [editFormId, setEditFormId] = useState<string | null>(null);
const [editTitle, setEditTitle] = useState("");
const [editDescription, setEditDescription] = useState("");


const editingForm = forms?.find(
  (form) => form.id === editFormId
);

useEffect(() => {
  if (!editingForm) return;

  setEditTitle(editingForm.title);
  setEditDescription(editingForm.description ?? "");
}, [editingForm]);


const {
  updateFormAsync,
  isPending: isUpdatingForm,
  error: updateFormError,
} = useUpdateForm(editFormId ?? "");

const handleUpdateForm = async (
  event: FormEvent<HTMLFormElement>
) => {
  event.preventDefault();

  if (!editFormId) return;

  try {
    await updateFormAsync({
      formId: editFormId,
      title: editTitle.trim(),
      description: editDescription.trim(),
    });

    setEditFormId(null);
  } catch {
    // The mutation error is available through updateFormError
  }
};

//dlltform
const [deleteFormId, setDeleteFormId] =
  useState<string | null>(null);

  const {
  deleteFormAsync,
  isPending: isDeletingForm,
  error: deleteFormError,
} = useDeleteForm();

const deletingForm = forms?.find(
  (form) => form.id === deleteFormId
);

const handleDeleteForm = async () => {
  if (!deleteFormId) return;

  try {
    await deleteFormAsync({
      formId: deleteFormId,
    });

    setDeleteFormId(null);
  } catch {
    // Mutation error is available through deleteFormError.
    // Keep the dialog open so the user can see it.
  }
};

//shareform
// Share form
const [shareFormId, setShareFormId] =
  useState<string | null>(null);

const [origin, setOrigin] = useState("");
const [copied, setCopied] = useState(false);

useEffect(() => {
  setOrigin(window.location.origin);
}, []);

const sharingForm = forms?.find(
  (form) => form.id === shareFormId
  
);

const publicFormUrl =
  shareFormId && origin
    ? `${origin}/form/${shareFormId}`
    : "";


const handleCopyFormLink = async () => {
  if (!publicFormUrl) return;

  try {
    await navigator.clipboard.writeText(publicFormUrl);
    setCopied(true);
  } catch (error) {
    console.error("Unable to copy form link:", error);
  }
};

const handleOpenPublicForm = () => {
  if (!publicFormUrl) return;

  window.open(
    publicFormUrl,
    "_blank",
    "noopener,noreferrer"
  );
};


//here status code
const {
  updateFormStatusAsync,
  isPending: isUpdatingFormStatus,
  error: updateFormStatusError,
} = useUpdateFormStatus(shareFormId ?? "");

const handlePublishForm = async () => {
  if (!shareFormId) return;

  try {
    await updateFormStatusAsync({
      formId: shareFormId,
      status: "PUBLISHED",
    });
  } catch {
    // The mutation error is available in updateFormStatusError.
  }
};

const handleDraftForm = async () => {
  if (!shareFormId) return;

  try {
    await updateFormStatusAsync({
      formId: shareFormId,
      status: "DRAFT",
    });
  } catch {
    // The mutation error is available in updateFormStatusError.
  }
};

const handleCloseForm = async () => {
  if (!shareFormId) return;

  try {
    await updateFormStatusAsync({
      formId: shareFormId,
      status: "CLOSED",
    });
  } catch {
    // Error updateFormStatusError me available hai.
  }
};

    return (
        <main className="text-white">
            <div className="mx-auto flex w-full max-w-5xl flex-col gap-6">
                <div className="flex flex-col gap-5 rounded-[1.75rem] border border-white/[0.09] bg-gradient-to-br from-[#1a2327] to-[#14161d] p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
                    <div>
                        <p className="text-xs font-medium uppercase tracking-[0.16em] text-emerald-100/65">Your workspace</p>
                        <h1 className="mt-2 text-3xl font-semibold tracking-tight">Your forms</h1>
                        <p className="mt-2 text-sm text-white/50">Create, organize, and share your forms.</p>
                    </div>

                    <Dialog open={open} onOpenChange={setOpen}>
                        <DialogTrigger asChild>
                            <Button className="rounded-xl bg-emerald-200 text-slate-950 hover:bg-emerald-100">
                                <Plus className="mr-2 size-4" /> Create form
                            </Button>
                        </DialogTrigger>
                        <DialogContent className="border-white/10 bg-zinc-950 text-white sm:max-w-md">
                            <DialogHeader>
                                <DialogTitle>Create Form</DialogTitle>
                                <DialogDescription className="text-white/60">
                                    Add a title and optional description.
                                </DialogDescription>
                            </DialogHeader>

                            <form className="space-y-4" onSubmit={handleSubmit}>
                                <div className="space-y-2">
                                    <label htmlFor="title" className="text-sm text-white/70">
                                        Title
                                    </label>
                                    <Input
                                        id="title"
                                        value={title}
                                        onChange={(event) => setTitle(event.target.value)}
                                        placeholder="Form title"
                                        className="border-white/10 bg-white/5 text-white placeholder:text-white/30"
                                    />
                                </div>

                                <div className="space-y-2">
                                    <label htmlFor="description" className="text-sm text-white/70">
                                        Description
                                    </label>
                                    <Textarea
                                        id="description"
                                        value={description}
                                        onChange={(event) => setDescription(event.target.value)}
                                        placeholder="Optional description"
                                        className="min-h-24 border-white/10 bg-white/5 text-white placeholder:text-white/30"
                                    />
                                </div>

                                {error ? (
                                    <p className="text-sm text-red-400">{error.message}</p>
                                ) : null}

                                <DialogFooter>
                                    <Button
                                        type="submit"
                                        disabled={status === "pending" || title.trim().length === 0}
                                        className="bg-white text-black hover:bg-white/90"
                                    >
                                        {status === "pending" ? "Creating..." : "Create"}
                                    </Button>
                                </DialogFooter>
                            </form>
                        </DialogContent>
                    </Dialog>
                </div>

                <section className="grid gap-3">
                    {isLoading ? (
                        <div className="rounded-2xl border border-white/[0.08] bg-[#14191f]/80 p-8 text-center text-sm text-white/50">
                            Loading your forms...
                        </div>
                    ) : formsError ? (
                        <div role="alert" className="rounded-2xl border border-red-300/10 bg-red-300/[0.04] p-6 text-sm text-red-300">
                            Unable to load your forms: {formsError.message}
                        </div>
                    ) : forms && forms.length > 0 ? (
                        forms.map((form) => (
                            <article
                                key={form.id}
                                className="rounded-2xl border border-white/[0.08] bg-[#14191f]/75 p-5 transition hover:border-white/[0.14] hover:bg-[#171e24]"
                            >
                                <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
                                    <div className="min-w-0 space-y-2">
                                        <div className="flex flex-wrap items-center gap-2">
                                        <h2 className="text-lg font-semibold text-white">
                                            {form.title}
                                        </h2>
                                        <span className={`rounded-full px-2.5 py-1 text-[10px] font-medium uppercase tracking-wide ${form.status === "PUBLISHED" ? "bg-emerald-200/10 text-emerald-100" : form.status === "CLOSED" ? "bg-rose-300/10 text-rose-200" : "bg-white/[0.07] text-white/50"}`}>
                                            {form.status}
                                        </span>
                                        </div>
                                        <p className="max-w-2xl text-sm text-white/50">
                                            {form.description || "No description added"}
                                        </p>
                                        <span className="block text-xs text-white/35">
                                            {form.createdAt
                                                ? `Created ${new Date(form.createdAt).toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" })}`
                                                : ""}
                                        </span>
                                    </div>

                                    <div className="flex flex-wrap items-center gap-2">
                                        <Button
                                            asChild
                                            variant="outline"
                                            size="icon"
                                            className="border-white/10 bg-white/[0.03] text-white hover:bg-white/[0.08]"
                                        >
                                            <Link
                                                href={`/dashboard/forms/${form.id}/submissions`}
                                                aria-label="View submissions"
                                            >
                                                <Eye className="size-4" />
                                            </Link>
                                        </Button>

                                        <Button
                                            asChild
                                            variant="outline"
                                            size="icon"
                                            className="border-white/10 bg-white/[0.03] text-white hover:bg-white/[0.08]"
                                        >
                                            <Link
                                                href={`/dashboard/forms/${form.id}`}
                                               aria-label="Manage form fields"
                                            >
                                                <PencilLine className="size-4" />
                                            </Link>
                                        </Button>

 <Button
  type="button"
  variant="outline"
  size="icon"
  className="border-white/10 bg-white/[0.03] text-white hover:bg-white/[0.08]"
  onClick={() => {
    setShareFormId(form.id);
    setCopied(false);
  }}
  aria-label={`Share ${form.title}`}
>
  <Share2 className="size-4" />
</Button>


<Button
  type="button"
  variant="outline"
  className="border-white/10 bg-white/[0.03] text-white hover:bg-white/[0.08]"
  onClick={() => setEditFormId(form.id)}
>
  Edit
</Button>

<Button
  type="button"
  variant="destructive"
  onClick={() => setDeleteFormId(form.id)}
>
  Delete
</Button>
                                    </div>
                                </div>
                            </article>
                        ))
                    ) : (
                        <div className="rounded-2xl border border-dashed border-white/15 bg-[#14191f]/60 px-6 py-14 text-center">
                            <span className="mx-auto grid size-12 place-items-center rounded-2xl bg-emerald-200/10 text-emerald-100"><Plus className="size-5" /></span>
                            <h2 className="mt-4 font-medium text-white">Create your first form</h2>
                            <p className="mt-1 text-sm text-white/45">Build a form and start collecting responses in minutes.</p>
                            <Button onClick={() => setOpen(true)} className="mt-5 rounded-xl bg-emerald-200 text-slate-950 hover:bg-emerald-100"><Plus className="mr-2 size-4" /> New form</Button>
                        </div>
                    )}
                </section>
            </div>





            <Dialog
  open={editFormId !== null}
  onOpenChange={(isOpen) => {
    if (!isOpen && !isUpdatingForm) {
      setEditFormId(null);
    }
  }}
>
  <DialogContent className="border-white/10 bg-zinc-950 text-white sm:max-w-md">
    <DialogHeader>
      <DialogTitle>Edit Form</DialogTitle>

      <DialogDescription className="text-white/60">
        Update the title and description of your form.
      </DialogDescription>
    </DialogHeader>

    <form
      className="space-y-4"
      onSubmit={handleUpdateForm}
    >
      <div>
        <label className="mb-1 block text-sm text-white/70">
          Title
        </label>

        <Input
          value={editTitle}
          onChange={(event) =>
            setEditTitle(event.target.value)
          }
          placeholder="Form title"
          maxLength={30}
        />
      </div>

      <div>
        <label className="mb-1 block text-sm text-white/70">
          Description
        </label>

        <Textarea
          value={editDescription}
          onChange={(event) =>
            setEditDescription(event.target.value)
          }
          placeholder="Optional form description"
          maxLength={300}
        />
      </div>

      {updateFormError ? (
        <p className="text-sm text-red-400">
          {updateFormError.message}
        </p>
      ) : null}

      <DialogFooter>
        <Button
          type="button"
          variant="outline"
          disabled={isUpdatingForm}
          onClick={() => setEditFormId(null)}
        >
          Cancel
        </Button>

        <Button
          type="submit"
          disabled={
            isUpdatingForm ||
            !editTitle.trim()
          }
          className="bg-white text-black"
        >
          {isUpdatingForm
            ? "Updating..."
            : "Update Form"}
        </Button>
      </DialogFooter>
    </form>
  </DialogContent>
</Dialog>



<Dialog
  open={deleteFormId !== null}
  onOpenChange={(isOpen) => {
    if (!isOpen && !isDeletingForm) {
      setDeleteFormId(null);
    }
  }}
>
  <DialogContent className="border-white/10 bg-zinc-950 text-white sm:max-w-md">
    <DialogHeader>
      <DialogTitle>Delete form?</DialogTitle>

      <DialogDescription className="text-white/60">
        Are you sure you want to delete
        {deletingForm
          ? ` "${deletingForm.title}"`
          : " this form"}
        ? This action cannot be undone.
      </DialogDescription>
    </DialogHeader>

    {deleteFormError ? (
      <p className="text-sm text-red-400">
        {deleteFormError.message}
      </p>
    ) : null}

    <DialogFooter>
      <Button
        type="button"
        variant="outline"
        disabled={isDeletingForm}
        onClick={() => setDeleteFormId(null)}
      >
        Cancel
      </Button>

      <Button
        type="button"
        variant="destructive"
        disabled={isDeletingForm}
        onClick={handleDeleteForm}
      >
        {isDeletingForm
          ? "Deleting..."
          : "Delete Form"}
      </Button>
    </DialogFooter>
  </DialogContent>
</Dialog>


<Dialog
  open={shareFormId !== null}
  onOpenChange={(isOpen) => {
    if (!isOpen && !isUpdatingFormStatus) {
      setShareFormId(null);
      setCopied(false);
    }
  }}
>
  <DialogContent className="border-white/10 bg-zinc-950 text-white sm:max-w-md">
    <DialogHeader>
      <DialogTitle>Share Form</DialogTitle>

      <DialogDescription className="text-white/60">
        {sharingForm?.status === "PUBLISHED"
          ? `Anyone with this link can open and submit "${
              sharingForm.title
            }".`
          : `"${sharingForm?.title ?? "This form"}" is currently a draft.`}
      </DialogDescription>
    </DialogHeader>

    <p className="text-sm text-white/60">
      Status: {sharingForm?.status ?? "Loading..."}
    </p>
    {updateFormStatusError ? (
      <p role="alert" className="text-sm text-red-300">
        {updateFormStatusError.message}
      </p>
    ) : null}

    {sharingForm?.status === "PUBLISHED" ? (
      <>
        {/* Sharing link section */}
        <div className="space-y-2">
          <label
            htmlFor="public-form-url"
            className="text-sm text-white/70"
          >
            Public form link
          </label>

          <div className="flex gap-2">
            <Input
              id="public-form-url"
              value={publicFormUrl}
              readOnly
              className="border-white/10 bg-white/5 text-white"
            />

            <Button
              type="button"
              variant="outline"
              disabled={!publicFormUrl}
              onClick={handleCopyFormLink}
              className="shrink-0 border-white/10 bg-white/5 text-white hover:bg-white/10"
            >
              {copied ? (
                <Check className="mr-2 size-4" />
              ) : (
                <Copy className="mr-2 size-4" />
              )}

              {copied ? "Copied" : "Copy"}
            </Button>
          </div>
        </div>

        <DialogFooter>
          <Button
            type="button"
            variant="outline"
            onClick={() => {
              setShareFormId(null);
              setCopied(false);
            }}
          >
            Close
          </Button>

          <Button
            type="button"
            disabled={!publicFormUrl}
            onClick={handleOpenPublicForm}
            className="bg-white text-black hover:bg-white/90"
          >
            <ExternalLink className="mr-2 size-4" />
            Open Form
          </Button>


   <Button
            type="button"
            disabled={
              isUpdatingFormStatus ||
              !shareFormId
            }
            onClick={handleDraftForm}
            className="bg-white text-black hover:bg-white/90"
          >
            {isUpdatingFormStatus
              ? "UnPublishing..."
              : "Draft Form"}
    </Button>


    <Button
  type="button"
  disabled={isUpdatingFormStatus || !shareFormId}
  onClick={handleCloseForm}
>
  {isUpdatingFormStatus
    ? "Closing..."
    : "Close Form"}
</Button>
        </DialogFooter>
      </>
    
    
 
) : sharingForm?.status === "CLOSED" ? (
  <>
    <div className="rounded-md border border-white/10 bg-white/5 p-4">
      <p className="text-sm text-white/70">
        This form is closed and is not accepting responses.
      </p>
    </div>

    <DialogFooter>
      <Button
        type="button"
        variant="outline"
        disabled={isUpdatingFormStatus}
        onClick={handleDraftForm}
      >
        Move to Draft
      </Button>

      <Button
        type="button"
        disabled={isUpdatingFormStatus || !shareFormId}
        onClick={handlePublishForm}
      >
        {isUpdatingFormStatus
          ? "Publishing..."
          : "Publish Again"}
      </Button>
    </DialogFooter>
  </>
) 
    
    
    
    
    : (
      <>
        {/* Draft form section */}
        <div className="rounded-md border border-white/10 bg-white/5 p-4">
          <p className="text-sm text-white/70">
            Publish this form before sharing it and accepting responses.
          </p>
        </div>

        {updateFormStatusError ? (
          <p className="text-sm text-red-400">
            {updateFormStatusError.message}
          </p>
        ) : null}

        <DialogFooter>
          <Button
            type="button"
            variant="outline"
            disabled={isUpdatingFormStatus}
            onClick={() => {
              setShareFormId(null);
              setCopied(false);
            }}
          >
            Close
          </Button>

          <Button
            type="button"
            disabled={
              isUpdatingFormStatus ||
              !shareFormId
            }
            onClick={handlePublishForm}
            className="bg-white text-black hover:bg-white/90"
          >
            {isUpdatingFormStatus
              ? "Publishing..."
              : "Publish Form"}
          </Button>
        </DialogFooter>
      </>
    )}
  </DialogContent>
</Dialog>
        </main>
    );
}







