import { createFileRoute } from "@tanstack/react-router"
import { Button } from "@/components/ui/button"

export const Route = createFileRoute("/_authenticated/about")({
  component: AboutPage,
})

function AboutPage() {
  return (
    <div className="about">
      <h2>About</h2>
      <p>This is a Progressive Web App built with React and Vite</p>
      <Button>Click me</Button>
    </div>
  )
}
