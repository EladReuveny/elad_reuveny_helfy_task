import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/$taskId')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/$taskId"!</div>
}
