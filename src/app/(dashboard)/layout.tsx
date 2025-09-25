import Header from "@/components/layout/header"
import Sidebar from "@/components/layout/sidebar"


export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="flex h-screen bg-background">
      {/* <Sidebar items={['Item 1', 'Item 2', 'Item 3']} /> */}
      <div className="flex-1 flex flex-col">
        <Header />
        <main className="flex-1 overflow-auto p-6">
          {children}
        </main>
      </div>
    </div>
  )
}