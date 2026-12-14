import { createFileRoute, useParams } from '@tanstack/react-router'
import { demoApiRouter } from '../../../queries/demo/demo.api'

export const Route = createFileRoute('/demo/get/$id')({
  component: RouteComponent,
})

function RouteComponent() {
  const { id } = useParams({ from: '/demo/get/$id' })
  const { data: response, isPending, isError, error } = demoApiRouter.get(id);
  if (isPending){
    return <h1>PENDING</h1>
  }
  if (isError){
    return <div>
      <h1>ERROR</h1>
      <h2>{error.message}</h2>
    </div>
  }
  return (
    <div>
      <h1>Demo page header</h1>
      <h2>Api pending status: {isPending ? "true" : "false"}</h2>
      <h2>Api error status: {isError ? "true" : "false"}</h2>
      <h2>Response of api, data: {response?.data.data}</h2>
      <h2>Response of api, statusCode: {response?.data.statusCode}</h2>
      <h2>Response of api, status: {response.data.status}</h2>
    </div>
  );
}
