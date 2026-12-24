import { getUserAccounts } from "@/actions/dashboard";
import { selectableCategories } from "@/data/categories";
import { AddTransactionForm } from "../_components/transaction-form";
import { getTransaction } from "@/actions/transaction";
import { PageHeader } from "@/components/layout/page-header";

export default async function AddTransactionPage({ searchParams }) {
  const accounts = await getUserAccounts();
  const params = await searchParams;
  const editId = params?.edit;

  let initialData = null;
  if (editId) {
    const transaction = await getTransaction(editId);
    initialData = transaction;
  }

  return (
    <div className="mx-auto max-w-3xl">
      <PageHeader
        back={{ href: "/dashboard", label: "Back to dashboard" }}
        title={editId ? "Edit transaction" : "Add transaction"}
        description={
          editId
            ? "Change the details of this transaction."
            : "Record income or an expense against one of your accounts."
        }
      />
      <AddTransactionForm
        accounts={accounts}
        categories={selectableCategories}
        editMode={!!editId}
        initialData={initialData}
      />
    </div>
  );
}