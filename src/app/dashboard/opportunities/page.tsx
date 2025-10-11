import { AddOpportunityDialog } from "@/components/opportunities/add-opportunity-dialog"
import { OpportunitiesTable } from "@/components/opportunities/opportunities-table"

export default function OpportunitiesPage() {
  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Funding Opportunities</h1>
          <p className="text-muted-foreground">
            Manage your professor contacts and funding opportunities
          </p>
        </div>
        <AddOpportunityDialog />
      </div>
      
      <OpportunitiesTable />
    </div>
  )
}