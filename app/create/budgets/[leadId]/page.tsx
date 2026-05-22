import CreateBudgetForm from "@/app/components/create/budget/CreateBudgetForm"

export default async function CreateBudgetPage({
    params,
}: {
    params: Promise<{ leadId: string }>
}) {
    const { leadId } = await params

    return (
        <CreateBudgetForm leadId={leadId} />
    )
}