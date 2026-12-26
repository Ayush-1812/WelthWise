import { getUserAccounts } from "@/actions/dashboard";
import { selectableCategories } from "@/data/categories";
import { AddTransactionForm } from "../_components/transaction-form";
import { getTransaction } from "@/actions/transaction";
import { PageHeader } from "@/components/layout/page-header";

export default async function AddTransactionPage({ searchParams }) {
  const params = await searchParams;
  const editId = params?.edit;

  // The accounts and the transaction being edited don't depend on each other,
  // so they load together.
  const [accounts, initialData] = await Promise.all([
    getUserAccounts(),
    editId ? getTransaction(editId) : null,
  ]);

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