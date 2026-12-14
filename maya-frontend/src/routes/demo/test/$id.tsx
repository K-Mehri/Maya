import { createFileRoute } from '@tanstack/react-router'
import { useEffect, useState } from 'react'

export const Route = createFileRoute('/demo/test/$id')({
  component: RouteComponent,
})

function RouteComponent() {
  // [value, setterCallback]
  const [counter, setCounter] = useState<number>(0) 

  // effect
  // useEffect(func, depList)
  // executes func, each time a dependency from the depList changes
  useEffect(() => {
    console.log(counter)
  }, [counter])

  return <div>
    <h1>Counter: {counter}</h1>
    <button onClick={() => setCounter(counter+1)}>
      go up
    </button>
    <br/>
    <button onClick={() => setCounter(0)}>
      reset
    </button>
  </div>
}
