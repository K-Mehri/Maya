import { createFileRoute } from '@tanstack/react-router'
import { MayaHeader } from './MayaHeader'

export const Route = createFileRoute('/main/home/')({
  component: RouteComponent,
})

function RouteComponent() {
  return <>
    <MayaHeader />

    <div className={[
      "flex flex-row justify-between",
      "absolute bottom-0 w-full",
      "px-7 py-3",
      "bg-[#D4703F33]",
      "border border-white/25 rounded-t-4xl"
    ].join(" ")}>
      <p>©2027. MayaBot. All Rights Reserved.</p>
      <p>Made with ❤️‍🔥 by KJ</p>
    </div>
  </>
}
